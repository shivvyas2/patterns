/** LeetCode's singly linked list node. Public, with public fields, because your Solution is loaded by its own
 *  class loader, and package-private access doesn't cross class loaders. */
public class ListNode {
    public int val;
    public ListNode next;
    public ListNode() {}
    public ListNode(int val) { this.val = val; }
    public ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}
