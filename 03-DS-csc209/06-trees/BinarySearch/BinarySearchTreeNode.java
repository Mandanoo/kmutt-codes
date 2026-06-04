package BinarySearch;
public class BinarySearchTreeNode {
    int info;
    BinarySearchTreeNode right, left;

    public BinarySearchTreeNode(int info, BinarySearchTreeNode right, BinarySearchTreeNode left) {
        this.info = info;
        this.right = right;
        this.left = left;
    }

    public BinarySearchTreeNode(int info) {
        this(info, null, null);
    }

    public void visit() {
        System.out.print(info + " ");
    }
}
