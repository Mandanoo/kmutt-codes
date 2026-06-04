public class DoublyLinkedListMain {
    public static void main(String[] args) {
        DoublyLinkedList list = new DoublyLinkedList();

        list.addToHead(10);
        list.addToTail(20);
        list.addToTail(30);
        list.addAt(1, 15);

        System.out.println("Head: " + list.peekHead());
        System.out.println("Tail: " + list.peekTail());
        System.out.println("Size: " + list.size());
        System.out.println("Value at index 1: " + list.getAt(1));
        System.out.println("Index of 20: " + list.find(20));

        System.out.println("Deleted head: " + list.deleteFromHead());
        System.out.println("Deleted tail: " + list.deleteFromTail());

        list.deleteVal(15);
        System.out.println("Size after deleteVal: " + list.size());

        list.addToTail(40);
        list.addToTail(50);
        list.reverse();
        System.out.println("New head after reverse: " + list.peekHead());
    }
}
