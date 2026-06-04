public class SinglyLinkedListMain {
    // Test the singly linked list.
    public static void main(String[] args) {
        SinglyLinkedList sll = new SinglyLinkedList();

        sll.addToTail(1, "John", "male", 3.90, "CS");
        sll.addToTail(2, "Ann", "female", 3.96, "IT");
        sll.addToTail(3, "Saw", "male", 4.00, "CE");

        System.out.println(sll.head.info.name);
        System.out.println(sll.head.info.name + " " + sll.head.next.info.gpa);
        System.out.println(sll.head.next.next.info.name);
        System.out.println(sll.tail.info.name);

        sll.addToHead(4, "Pita", "male", 3.3, "CS");
        sll.addToHead(5, "WhoWhoWho", "male", 2.4, "Robotics");
        System.out.println(sll.head.info.name);
        System.out.println(sll.head.next.next.next.info.name);

        Student deletedNode = sll.deleteFromHead();
        System.out.println(deletedNode.name);
        System.out.println(sll.head.info.name);

        SinglyLinkedList sll2 = new SinglyLinkedList();
        sll2.addToHead(11, "Anutin", "male", 2.0, "Engineer");
        Student x = sll2.deleteFromHead();
        System.out.println(x.name);
        x = sll2.deleteFromHead();

        x = sll.deleteFromTail();
        System.out.println(sll.tail.info.name);

        x = sll.searchByName("Pita");
        System.out.println(x.ID);

        int c = sll.countNumberOfStudentsByMajor("CS");
        System.out.println("There are " + c + " CS students.");
    }
}
