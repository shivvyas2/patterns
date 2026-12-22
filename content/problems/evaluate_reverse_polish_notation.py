SUMMARY = "Evaluate an arithmetic expression written in postfix form, where each operator comes after its two operands. Division throws away the fractional part, rounding toward zero."

CUES = [
    "operator comes after its operands",
    "evaluate an expression given as tokens",
    "use the two most recent results",
]

IDEA = "Read tokens left to right. A number goes on a stack. An operator takes the top two numbers, combines them, and pushes the result back. The last value on the stack is the answer."

APPROACHES = [
    {"name": "Repeatedly rewrite the token list", "idea": "Scan for the first operator, replace it and its two operands with the result, and repeat.", "time": "O(n^2)", "space": "O(n)"},
    {"name": "Stack", "idea": "Push numbers. On an operator pop b, then a, and push a op b.", "time": "O(n)", "space": "O(n)"},
]

STARTER = '''def eval_rpn(tokens: list[str]) -> int:
    # Tokens are numbers or one of + - * /. Division truncates toward zero.
    pass
'''

SOLUTION = '''def eval_rpn(tokens: list[str]) -> int:
    stack = []
    for t in tokens:
        if t in ("+", "-", "*", "/"):
            b = stack.pop()  # the right operand is on top
            a = stack.pop()
            if t == "+":
                stack.append(a + b)
            elif t == "-":
                stack.append(a - b)
            elif t == "*":
                stack.append(a * b)
            else:
                stack.append(int(a / b))  # int() truncates toward zero
        else:
            stack.append(int(t))
    return stack[0]
'''

TESTS = '''
CASES = [
    ("Add then multiply", lambda: expect(eval_rpn(["3", "4", "+", "2", "*"]), 14, "(3 + 4) * 2")),
    ("Single number", lambda: expect(eval_rpn(["42"]), 42, "just 42")),
    ("Subtraction order", lambda: expect(eval_rpn(["10", "3", "-"]), 7, "10 - 3")),
    ("Division order", lambda: expect(eval_rpn(["20", "4", "/"]), 5, "20 / 4")),
    ("Truncates toward zero for a negative result", lambda: expect(eval_rpn(["7", "-2", "/"]), -3, "7 / -2")),
    ("Truncates toward zero, negative over positive", lambda: expect(eval_rpn(["-7", "2", "/"]), -3, "-7 / 2")),
    ("Negative numbers as tokens", lambda: expect(eval_rpn(["-3", "-4", "*"]), 12, "-3 * -4")),
    ("Longer expression", lambda: expect(eval_rpn(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]), 22, "longer expression")),
    ("Long chain of additions", lambda: expect(eval_rpn(["1"] + ["1", "+"] * 100_000), 100_001, "100,000 additions")),
]
'''

TRAPS = [
    "Mixing up operand order. For - and /, the first value popped is the right operand, so compute second_popped op first_popped.",
    "Using // for division. Floor division rounds -3.5 down to -4, but the problem wants -3. Use int(a / b).",
    "Treating '-5' as an operator because it starts with a minus. Only the single character '-' is an operator.",
]

FOLLOWUPS = [
    {"q": "Why is postfix easy to evaluate?", "a": "It needs no parentheses or precedence rules. Order of tokens already says what to do first."},
    {"q": "How would you convert a normal infix expression to postfix?", "a": "Shunting-yard: output numbers directly, and keep operators on a stack, popping higher or equal precedence ones before pushing a new one."},
    {"q": "What if the expression might be invalid?", "a": "Check there are two values before each operator and exactly one value left at the end, and raise an error otherwise."},
]

FLASHCARDS = [
    {"front": "RPN: what do you do with a number token?", "back": "Push it on the stack."},
    {"front": "RPN: what do you do with an operator token?", "back": "Pop b, pop a, push a op b."},
    {"front": "RPN: how to divide so the result truncates toward zero?", "back": "int(a / b), not a // b."},
    {"front": "Cue: 'expression with operators after operands'", "back": "Stack of operands."},
]

RELATED = ["valid-parentheses", "min-stack", "daily-temperatures"]

VIDEO = "iu0082c4HDE"

WALK = {
    "call": "eval_rpn([\"4\", \"13\", \"5\", \"/\", \"+\"])",
    "watch": [
        "t",
        "stack",
        "a",
        "b"
    ],
    "notes": {
        "if t in (\"+\", \"-\", \"*\", \"/\")": "An operator: it works on the two newest numbers.",
        "b = stack.pop()": "The top of the stack is the right operand.",
        "a = stack.pop()": "The next one down is the left operand.",
        "stack.append(int(a / b))": "Division truncates toward zero, which int() of a float does.",
        "stack.append(int(t))": "A number: push it and wait for an operator.",
        "return stack[0]": "One value is left: the answer."
    }
}

LEETCODE = {
    "method": "evalRPN", "params": ["tokens: List[str]"], "returns": "int", "ours": "eval_rpn",
    "examples": [["[\"2\",\"1\",\"+\",\"3\",\"*\"]"], ["[\"4\",\"13\",\"5\",\"/\",\"+\"]"], ["[\"10\",\"6\",\"9\",\"3\",\"+\",\"-11\",\"*\",\"/\",\"*\",\"17\",\"+\",\"5\",\"+\"]"]],
}
