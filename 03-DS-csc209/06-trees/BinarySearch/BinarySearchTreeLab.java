package BinarySearch;
    
public class BinarySearchTreeLab {
    public static void main (String[] args) {
        BinarySearchTree tree = new BinarySearchTree();
        tree.insert(500); tree.insert(700);
        tree.insert(200); tree.insert(1000);
        tree.insert(100); tree.insert(800);
        tree.insert(20); tree.insert(330);
        tree.insert(50); tree.insert(900);
        tree.insert(550); tree.insert(300);
        System.out.println(tree.root.right.right.info);
        tree.search(50); tree.search(666);
        tree.preOrdertraversal(tree.root);
        System.out.println("");
        tree.inOrdertraversal(tree.root);
        System.out.println("");
        tree.postOrdertraversal(tree.root); System.out.println("");
        tree.deleteByMerging(700);
        System.out.println(tree.root.right.info); //550
        tree.deleteByMerging(200);
        System.out.println(tree.root.left.info); //100
        System.out.println(tree.root.left.right.info); //330
        
    }
}