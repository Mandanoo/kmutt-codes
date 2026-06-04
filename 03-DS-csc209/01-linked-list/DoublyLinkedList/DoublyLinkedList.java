

public class DoublyLinkedList {
    DoublyNode head;
    DoublyNode tail;
    int size;

    // Create an empty list.
    public DoublyLinkedList() {
        head = null;
        tail = null;
        size = 0;
    }

    // Check if list has no nodes.
    public boolean isEmpty(){
        return size == 0;
    }

    // Return number of nodes.
    public int size(){
        return size;
    }
    
    // Get first value.
    public int peekHead() {
        if(isEmpty()){
            throw new IllegalStateException("List is empty");
        }
        return head.val;
    }

    // Get last value.
    public int peekTail() {
        if(isEmpty()){
            throw new IllegalStateException("List is empty");
        }
        return tail.val;
    }

    // Add new node at the front.
    public void addToHead(int val){
        if(isEmpty()){
            head = tail = new DoublyNode(val, null, null);
        } else {
            DoublyNode node = new DoublyNode(val, head, null);
            head.prev = node;
            head = node;
        }
        size++;
    }

    // Add new node at the end.
    public void addToTail(int val){
        if(isEmpty()){
            head = tail = new DoublyNode(val, null, null);
        } else {
            DoublyNode node = new DoublyNode(val, null, tail);
            tail.next = node;
            tail = node;
        }
        size++;
    }

    // Add new node at index.
    public void addAt(int index, int val){
        if(index < 0 || index > size){
            throw new IllegalArgumentException("index out of bound");
        }

        if(index == 0){
            addToHead(val);
            return;
        }

        if(index == size){
            addToTail(val);
            return;
        }

        DoublyNode curr = head;
        for(int i = 0; i < index; i++){
            curr = curr.next;
        }

        DoublyNode node = new DoublyNode(val, curr, curr.prev);
        curr.prev.next = node;
        curr.prev = node;
        size++;
    }


    // Delete first node.
    public int deleteFromHead(){
        if(isEmpty()){
            throw new IllegalArgumentException("List is empty");
        } 
        int value = head.val;
        head = head.next;
        if(head == null){
            tail = null;
        } else {
            head.prev = null;
        }
        size--;
        return value;
    }

    // Delete last node.
    public int deleteFromTail(){

        if(isEmpty()){
            throw new IllegalArgumentException("List is empty");
        } 

        int value = tail.val;
        tail = tail.prev;
        if(tail == null){
            head = null;
        } else {
            tail.next = null;   
        }
        size--;
        return value;
    }

    // Delete node at index.
    public int deleteAt(int index) {
        if(index < 0 || index >= size){
            throw new IllegalArgumentException("Cannot delete at that index");
        }

        if(index == 0){
            return deleteFromHead();
        }
        if(index == size - 1){
            return deleteFromTail();
        }

        DoublyNode curr = head;
        //current is at index
        for(int i = 0; i < index; i++){
            curr = curr.next;
        }

        curr.prev.next = curr.next;
        curr.next.prev = curr.prev;
        size--;
        return curr.val;
    }

    // Delete first node with this value.
    public boolean deleteVal(int val){
        DoublyNode curr = head;
        while(curr != null){
            if(curr.val == val){
                if(curr == head){
                    deleteFromHead();
                } else if(curr == tail){
                    deleteFromTail();
                } else {
                    curr.prev.next = curr.next;
                    curr.next.prev = curr.prev;
                    size--;
                }
                return true;
            }
            curr = curr.next;
        }
        return false;
    }

    // Get value at index.
    public int getAt(int index){
        if(index < 0 || index >= size){
            throw new IndexOutOfBoundsException("Index out of bounds");
        }

        DoublyNode curr;
        if(index < size/2) {
            curr = head;
            for(int i = 0; i < index; i++){
                curr = curr.next;
            }
        } else {
            curr = tail;
            for(int i = size - 1 ; i > index; i--){
                curr = curr.prev;
            }
        }
        return curr.val;
    }


    // Find index of value.
    public int find(int val){
        DoublyNode curr = head;
        int index = 0;
        while(curr != null){
            if(curr.val == val){
                return index;
            }
            curr = curr.next;
            index++;
        }
        return -1;
    }

    // Reverse the list.
    public void reverse(){
        DoublyNode curr = head;
        while(curr != null){
            DoublyNode temp = curr.next;
            curr.next = curr.prev;
            curr.prev = temp;
            curr = temp;
        }
        DoublyNode oldHead = head;
        head = tail;
        tail = oldHead;
    }
}
