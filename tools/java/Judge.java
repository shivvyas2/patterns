import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.PrintStream;
import java.lang.reflect.*;
import java.net.URL;
import java.net.URLClassLoader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.*;
import javax.tools.JavaCompiler;
import javax.tools.JavaFileObject;
import javax.tools.SimpleJavaFileObject;
import javax.tools.ToolProvider;
import java.net.URI;
import com.sun.source.tree.*;
import com.sun.source.util.JavacTask;
import com.sun.source.util.SourcePositions;
import com.sun.source.util.TreeScanner;
import com.sun.source.util.Trees;

/**
 * Judges Java solutions in the browser (under CheerpJ). The page calls three static methods:
 *
 *   compile(source)            → "" when it compiled, otherwise javac's messages, with "Line n:" in front
 *   call(method, argsJson, ip, ms) → {"got": ...} or {"error": "..."}, plus "stdout" when you printed something
 *
 * Arguments arrive as LeetCode writes them (JSON; linked lists and trees as lists) and are turned into whatever
 * types your method declares, read by reflection: int[], List<Integer>, char[][], ListNode, TreeNode...
 * Answers go back as JSON the same way, and the page compares them with the expected ones.
 */
public final class Judge {
    private static JavaCompiler compiler;  // kept: the first compile warms it up (seconds), later ones are fast
    private static int build = 0;
    private static Class<?> solution;

    /** LeetCode's Java editor imports these for you. They go on line 1, so line numbers don't move. */
    private static final String IMPORTS = "import java.util.*; import java.util.function.*; import java.util.stream.*; ";

    public static String compile(String source) {
        try {
            solution = null;
            if (compiler == null) compiler = ToolProvider.getSystemJavaCompiler();
            File dir = new File(System.getProperty("sheetcode.dir", "/files/sheetcode") + "/" + (++build));  // /files is CheerpJ's writable disk
            dir.mkdirs();
            File file = new File(dir, "Solution.java");
            Files.write(file.toPath(), (IMPORTS + withClock(IMPORTS + source)).getBytes(StandardCharsets.UTF_8));
            ByteArrayOutputStream err = new ByteArrayOutputStream();
            int code = compiler.run(null, null, err, "-nowarn", "-g", "-proc:none", "-encoding", "UTF-8",
                    "-cp", System.getProperty("java.class.path"), "-d", dir.getPath(), file.getPath());
            String messages = err.toString(StandardCharsets.UTF_8).replace(file.getPath() + ":", "Line ");
            if (code != 0) return messages.isEmpty() ? "Your code didn't compile." : messages;
            URLClassLoader loader = new URLClassLoader(new URL[]{dir.toURI().toURL()}, Judge.class.getClassLoader());
            solution = loader.loadClass("Solution");
            return "";
        } catch (ClassNotFoundException e) {
            return "Couldn't find class Solution. Keep the class name LeetCode gives it.";
        } catch (Throwable e) {
            return "Couldn't compile: " + e;
        }
    }

    // ---- Time limit ----
    // Java here runs on the page's own thread, so nothing outside can stop a loop that never ends. Instead,
    // compile() adds "Judge.tick();" at the top of every loop body and method body (on the same line, so line
    // numbers don't move), and tick() stops the run once its time is up.

    /** An Error, not an Exception, so a catch (Exception e) in your code doesn't swallow it. */
    public static final class TimeLimit extends Error {
        TimeLimit() { super("Time limit exceeded", null, false, false); }
    }
    private static long deadline = Long.MAX_VALUE;
    private static int ticks = 0;

    public static void tick() {
        if ((++ticks & 1023) == 0 && System.currentTimeMillis() > deadline) throw new TimeLimit();
    }

    /** The source (without the imports prefix) with tick() calls added. Falls back to the source unchanged. */
    private static String withClock(String full) {
        try {
            JavaFileObject file = new SimpleJavaFileObject(URI.create("string:///Solution.java"), JavaFileObject.Kind.SOURCE) {
                @Override public CharSequence getCharContent(boolean ignore) { return full; }
            };
            JavacTask task = (JavacTask) compiler.getTask(null, null, d -> {}, List.of("-proc:none"), null, List.of(file));
            SourcePositions pos = Trees.instance(task).getSourcePositions();
            TreeMap<Long, String> inserts = new TreeMap<>();
            for (CompilationUnitTree unit : task.parse()) {
                new TreeScanner<Void, Void>() {
                    void body(StatementTree b) {
                        if (b == null) return;
                        long start = pos.getStartPosition(unit, b), end = pos.getEndPosition(unit, b);
                        if (start < 0 || end < 0) return;
                        if (b instanceof BlockTree) inserts.merge(start + 1, " Judge.tick(); ", String::concat);
                        else { inserts.merge(start, "{ Judge.tick(); ", String::concat); inserts.merge(end, " }", (a, c) -> c + a); }
                    }
                    @Override public Void visitWhileLoop(WhileLoopTree t, Void v) { body(t.getStatement()); return super.visitWhileLoop(t, v); }
                    @Override public Void visitDoWhileLoop(DoWhileLoopTree t, Void v) { body(t.getStatement()); return super.visitDoWhileLoop(t, v); }
                    @Override public Void visitForLoop(ForLoopTree t, Void v) { body(t.getStatement()); return super.visitForLoop(t, v); }
                    @Override public Void visitEnhancedForLoop(EnhancedForLoopTree t, Void v) { body(t.getStatement()); return super.visitEnhancedForLoop(t, v); }
                    @Override public Void visitMethod(MethodTree t, Void v) {
                        boolean constructor = t.getName().contentEquals("<init>");  // this()/super() must stay first
                        if (!constructor) body(t.getBody());
                        return super.visitMethod(t, v);
                    }
                }.scan(unit, null);
            }
            StringBuilder out = new StringBuilder(full);
            for (Map.Entry<Long, String> e : inserts.descendingMap().entrySet()) out.insert(e.getKey().intValue(), e.getValue());
            return out.substring(IMPORTS.length());
        } catch (Throwable e) {
            return full.substring(IMPORTS.length());
        }
    }

    public static String call(String method, String argsJson, int inplace, int limitMs) {
        PrintStream realOut = System.out;
        ByteArrayOutputStream printed = new ByteArrayOutputStream();
        StringBuilder out = new StringBuilder("{");
        try {
            List<?> raw = (List<?>) new Json(argsJson).value();
            if (solution == null) throw new IllegalStateException("Compile your code first.");
            Method m = find(method, raw.size());
            Type[] types = m.getGenericParameterTypes();
            Object[] args = new Object[raw.size()];
            for (int i = 0; i < args.length; i++) args[i] = convert(raw.get(i), types[i]);
            Constructor<?> make = solution.getDeclaredConstructor();
            make.setAccessible(true);
            Object self = make.newInstance();
            m.setAccessible(true);
            System.setOut(new PrintStream(printed, true, StandardCharsets.UTF_8));
            deadline = System.currentTimeMillis() + limitMs;
            Object result = m.invoke(self, args);
            out.append("\"got\":").append(json(inplace >= 0 ? args[inplace] : result));
        } catch (InvocationTargetException e) {
            out.append("\"error\":").append(quote(describe(e.getCause())));
        } catch (Throwable e) {
            out.append("\"error\":").append(quote(describe(e)));
        } finally {
            deadline = Long.MAX_VALUE;
            System.setOut(realOut);
        }
        String text = printed.toString(StandardCharsets.UTF_8);
        if (!text.isEmpty()) out.append(",\"stdout\":").append(quote(text.length() > 2000 ? text.substring(text.length() - 2000) : text));
        return out.append("}").toString();
    }

    private static Method find(String name, int arity) throws NoSuchMethodException {
        for (Method m : solution.getDeclaredMethods())
            if (m.getName().equals(name) && m.getParameterCount() == arity) return m;
        throw new NoSuchMethodException("Couldn't find a method called " + name + " with " + arity
                + " parameter" + (arity == 1 ? "" : "s") + ". Keep the name LeetCode gives it.");
    }

    /** "java.lang.ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5 (line 7)". */
    private static String describe(Throwable e) {
        if (e == null) return "Unknown error";
        if (e instanceof TimeLimit) return "TIME_LIMIT";
        if (e instanceof StackOverflowError) return "Stack overflow: your recursion never stops (or goes too deep).";
        String text = e.getMessage() == null ? e.getClass().getName() : e.getClass().getName() + ": " + e.getMessage();
        for (StackTraceElement at : e.getStackTrace())
            if ("Solution.java".equals(at.getFileName()) && at.getLineNumber() > 0) return text + " (line " + at.getLineNumber() + ")";
        return text;
    }

    // ---- JSON in: LeetCode's format → the types your method declares ----

    private static Object convert(Object v, Type t) {
        if (t instanceof ParameterizedType) {
            Type raw = ((ParameterizedType) t).getRawType();
            Type inner = ((ParameterizedType) t).getActualTypeArguments()[0];
            if (raw == List.class || raw == Collection.class || raw == ArrayList.class || raw == Iterable.class) {
                List<Object> out = new ArrayList<>();
                for (Object e : (List<?>) v) out.add(convert(e, inner));
                return out;
            }
            if (raw == Set.class || raw == HashSet.class) {
                Set<Object> out = new HashSet<>();
                for (Object e : (List<?>) v) out.add(convert(e, inner));
                return out;
            }
        }
        Class<?> c = (Class<?>) t;
        if (v == null && !c.isPrimitive()) return null;  // an empty list or tree is written null
        if (c == ListNode.class) return list((List<?>) v);
        if (c == TreeNode.class) return tree((List<?>) v);
        if (c == int.class || c == Integer.class) return ((Number) v).intValue();
        if (c == long.class || c == Long.class) return ((Number) v).longValue();
        if (c == double.class || c == Double.class) return ((Number) v).doubleValue();
        if (c == boolean.class || c == Boolean.class) return v;
        if (c == char.class || c == Character.class) return ((String) v).charAt(0);
        if (c == String.class) return v;
        if (c.isArray()) {
            List<?> items = (List<?>) v;
            Object arr = Array.newInstance(c.getComponentType(), items.size());
            for (int i = 0; i < items.size(); i++) Array.set(arr, i, convert(items.get(i), c.getComponentType()));
            return arr;
        }
        if (c == Object.class) return v;
        throw new IllegalArgumentException("Can't pass an argument as " + c.getSimpleName());
    }

    private static ListNode list(List<?> values) {
        ListNode head = null;
        for (int i = values.size() - 1; i >= 0; i--) head = new ListNode(((Number) values.get(i)).intValue(), head);
        return head;
    }

    /** Level order with null for gaps, as LeetCode writes trees. */
    private static TreeNode tree(List<?> values) {
        if (values.isEmpty() || values.get(0) == null) return null;
        List<TreeNode> nodes = new ArrayList<>();
        for (Object v : values) nodes.add(v == null ? null : new TreeNode(((Number) v).intValue()));
        int k = 1;
        for (TreeNode node : nodes) {
            if (node == null) continue;
            node.left = k < nodes.size() ? nodes.get(k++) : null;
            node.right = k < nodes.size() ? nodes.get(k++) : null;
        }
        return nodes.get(0);
    }

    // ---- JSON out: your answer as LeetCode prints it ----

    private static String json(Object v) {
        if (v == null) return "null";
        if (v instanceof String) return quote((String) v);
        if (v instanceof Character) return quote(String.valueOf(v));
        if (v instanceof Boolean || v instanceof Integer || v instanceof Long || v instanceof Short || v instanceof Byte) return v.toString();
        if (v instanceof Number) {
            double d = ((Number) v).doubleValue();
            return Double.isFinite(d) ? Double.toString(d) : "null";
        }
        StringBuilder b = new StringBuilder("[");
        if (v instanceof ListNode) {
            int n = 0;
            for (ListNode p = (ListNode) v; p != null && n < 10000; p = p.next, n++) b.append(n == 0 ? "" : ",").append(p.val);
            return b.append("]").toString();
        }
        if (v instanceof TreeNode) {
            List<String> out = new ArrayList<>();
            List<TreeNode> level = new ArrayList<>(Collections.singletonList((TreeNode) v));
            while (!level.isEmpty()) {
                List<TreeNode> next = new ArrayList<>();
                for (TreeNode t : level) {
                    if (t == null) { out.add("null"); continue; }
                    out.add(String.valueOf(t.val));
                    next.add(t.left);
                    next.add(t.right);
                }
                level = next;
            }
            while (!out.isEmpty() && out.get(out.size() - 1).equals("null")) out.remove(out.size() - 1);
            return "[" + String.join(",", out) + "]";
        }
        boolean first = true;
        if (v.getClass().isArray()) {
            for (int i = 0; i < Array.getLength(v); i++) { b.append(first ? "" : ",").append(json(Array.get(v, i))); first = false; }
        } else if (v instanceof Iterable) {
            for (Object e : (Iterable<?>) v) { b.append(first ? "" : ",").append(json(e)); first = false; }
        } else {
            return quote(v.toString());
        }
        return b.append("]").toString();
    }

    private static String quote(String s) {
        StringBuilder b = new StringBuilder("\"");
        for (char ch : s.toCharArray()) {
            switch (ch) {
                case '"': b.append("\\\""); break;
                case '\\': b.append("\\\\"); break;
                case '\n': b.append("\\n"); break;
                case '\r': b.append("\\r"); break;
                case '\t': b.append("\\t"); break;
                default: if (ch < 0x20) b.append(String.format("\\u%04x", (int) ch)); else b.append(ch);
            }
        }
        return b.append("\"").toString();
    }

    /** Just enough JSON for test cases: arrays, numbers, strings, true, false, null. */
    private static final class Json {
        private final String s;
        private int i = 0;
        Json(String s) { this.s = s; }

        Object value() {
            skip();
            char c = s.charAt(i);
            if (c == '[') {
                i++;
                List<Object> out = new ArrayList<>();
                skip();
                if (s.charAt(i) == ']') { i++; return out; }
                while (true) {
                    out.add(value());
                    skip();
                    if (s.charAt(i++) == ']') return out;
                }
            }
            if (c == '"') {
                StringBuilder b = new StringBuilder();
                i++;
                while (s.charAt(i) != '"') {
                    char ch = s.charAt(i++);
                    if (ch == '\\') {
                        char e = s.charAt(i++);
                        if (e == 'n') b.append('\n'); else if (e == 't') b.append('\t'); else if (e == 'r') b.append('\r');
                        else if (e == 'u') { b.append((char) Integer.parseInt(s.substring(i, i + 4), 16)); i += 4; }
                        else b.append(e);
                    } else b.append(ch);
                }
                i++;
                return b.toString();
            }
            if (s.startsWith("true", i)) { i += 4; return Boolean.TRUE; }
            if (s.startsWith("false", i)) { i += 5; return Boolean.FALSE; }
            if (s.startsWith("null", i)) { i += 4; return null; }
            int start = i;
            while (i < s.length() && "+-0123456789.eE".indexOf(s.charAt(i)) >= 0) i++;
            String num = s.substring(start, i);
            if (num.contains(".") || num.contains("e") || num.contains("E")) return Double.parseDouble(num);
            return Long.parseLong(num);
        }

        private void skip() { while (i < s.length() && Character.isWhitespace(s.charAt(i))) i++; }
    }
}
