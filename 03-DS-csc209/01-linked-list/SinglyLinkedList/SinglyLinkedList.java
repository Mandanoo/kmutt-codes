class SinglyLinkedList {
    SinglyNode head, tail;

    // Create an empty list.
    public SinglyLinkedList() {
        head = tail = null;
    }

    // Check if list has no nodes.
    public boolean isEmpty(){
        return head == null;
    }

    // Add new student at the end.
    public void addToTail (int ID, String name, String gender, double gpa, String major){
        Student st = new Student(ID, name, gender, gpa, major);
        if(isEmpty()){
            head = tail = new SinglyNode(st, null);
        } else {
            tail.next = new SinglyNode(st, null);
            tail = tail.next;
        }
    }

    // Add new student at the front.
    public void addToHead(int i, String n, String g, double gpa, String m) {
        Student st = new Student(i, n, g, gpa, m);
        head = new SinglyNode(st, head);
        if(tail == null){
            tail = head;
        }
    }

    // Delete first student.
    public Student deleteFromHead(){
        Student st = null;
        
        if(isEmpty()){
            return st;
        } else if (head == tail) {
            st = head.info;
            head = tail = null;
        } else {
            st = head.info;
            head = head.next;
        }
        return st;
    }

    // Delete last student.
    public Student deleteFromTail(){
        Student st = null;

        if(isEmpty()) {
            return st;
        } else if (head == tail) {
            st = head.info; 
            head = tail = null;
        } else {
            SinglyNode temp = head;
            while(temp.next != tail){
                temp = temp.next;
            }
            st = tail.info;
            temp.next = null;
            tail = temp;
        }

        return st;
    }

    // Search student by name.
    public Student searchByName(String name) {
        if (isEmpty()) {
            return null;
        }
        SinglyNode temp = head;
        while (temp != null) {
            if (temp.info.getName().equalsIgnoreCase(name)) {
                return temp.info;
            }
            temp = temp.next;
        }
        return null;
    }

    // Count students in a major.
    public int countNumberOfStudentsByMajor(String searchMajor){
        int count = 0;
        SinglyNode temp = head;

        while(temp != null){
            if((temp.info.major).equalsIgnoreCase(searchMajor)){
                count++;
            }
            temp = temp.next;
        }
        return count;
    }
}
