package BinarySearch;
public class BinarySearchTree {
    BinarySearchTreeNode root;

    public BinarySearchTree(BinarySearchTreeNode root) {
        this.root = root;
    }

    public BinarySearchTree() {
        this(null);
    }

    public void insert(int newValue) {
        if ( root == null ) {  
            root = new BinarySearchTreeNode(newValue);
            return;
        } 
        BinarySearchTreeNode temp = root, prev = root;
        while (temp != null) {
            prev = temp;
            if (newValue >= temp.info) {
                temp = temp.right;
            } else {
                temp = temp.left;
            }
        }  //when loop terminates prev will point to parent of the new node
        if ( newValue >= prev.info ) {
            prev.right = new BinarySearchTreeNode(newValue);
        } else {
            prev.left = new BinarySearchTreeNode(newValue);
        }

    }
    
    public void preOrdertraversal(BinarySearchTreeNode p) {
        if ( p == null) {  //anchor of the recursion
            return;
        }
        
        p.visit();
        preOrdertraversal(p.left);
        preOrdertraversal(p.right);
    }

    public void inOrdertraversal(BinarySearchTreeNode p) {
        if ( p == null) {  //anchor  
            return;
        }
        
        inOrdertraversal(p.left);
        p.visit();
        inOrdertraversal(p.right);
    }
    public void postOrdertraversal(BinarySearchTreeNode p) {
        if ( p == null) {  //anchor 
            return;
        }
        
        postOrdertraversal(p.left);
        postOrdertraversal(p.right);
        p.visit();
    }


    public BinarySearchTreeNode search(int key) {
        BinarySearchTreeNode temp = root;
        while(temp != null) {
            if (key == temp.info) {
                System.out.println("Found "+key);
                return temp;
            } else if ( key >= temp.info ) {
                temp = temp.right;
            } else {
                temp = temp.left;
            }
        }
        System.out.println("No " + key+ " on the tree.");
        return temp;
    }

    public BinarySearchTreeNode deleteByMerging(int key) {
        BinarySearchTreeNode deletedNode = searchNode(root, key);
        root = deleteByMerging(root, key);
        return deletedNode;
    }

    private BinarySearchTreeNode deleteByMerging(BinarySearchTreeNode p, int key) {
        if ( p == null ) {
            return null;
        }

        if ( key < p.info ) {
            p.left = deleteByMerging(p.left, key);
        } else if ( key > p.info ) {
            p.right = deleteByMerging(p.right, key);
        } else {
            if ( p.left == null ) {
                return p.right;
            }

            if ( p.right == null ) {
                return p.left;
            }

            BinarySearchTreeNode rightmost = p.left;
            while ( rightmost.right != null ) {
                rightmost = rightmost.right;
            }

            rightmost.right = p.right;
            return p.left;
        }

        return p;
    }

    public BinarySearchTreeNode delelteByCopying(int key) {
        BinarySearchTreeNode deletedNode = searchNode(root, key);
        root = delelteByCopying(root, key);
        return deletedNode;
    }

    private BinarySearchTreeNode delelteByCopying(BinarySearchTreeNode p, int key) {
        if ( p == null ) {
            return null;
        }

        if ( key < p.info ) {
            p.left = delelteByCopying(p.left, key);
        } else if ( key > p.info ) {
            p.right = delelteByCopying(p.right, key);
        } else {
            if ( p.left == null ) {
                return p.right;
            }

            if ( p.right == null ) {
                return p.left;
            }

            BinarySearchTreeNode current = p.right;
            while ( current.left != null ) {
                current = current.left;
            }

            p.info = current.info;
            p.right = delelteByCopying(p.right, current.info);
        }

        return p;
    }

    private BinarySearchTreeNode searchNode(BinarySearchTreeNode p, int key) {
        if ( p == null ) {
            return null;
        }

        if ( key == p.info ) {
            return p;
        }

        if ( key > p.info ) {
            return searchNode(p.right, key);
        }

        return searchNode(p.left, key);
    }


}
