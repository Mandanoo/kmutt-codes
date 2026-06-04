public class SortingLab {
    public static void main(String[] args) {
        MyData d1 = new MyData(60);
        d1.add(60); d1.add(400); d1.add(9301);
        d1.add(200); d1.add(20); d1.add(40);
        d1.add(3266); d1.add(211); d1.add(33);
        d1.add(50068); d1.add(903); d1.add(2);
        d1.add(66); d1.add(70); d1.add(333); d1.add(111);
        d1.add(22222); d1.add(71234); d1.add(54321);
        d1.printAll();
        MyData d2 = new MyData(60);
        d1.cloneTo(d2);
        d2.selectionSort();
        System.out.print("Selection sort: ");
        d2.printAll();

        MyData d3 = new MyData(60);
        d1.cloneTo(d3);

        d3.printAll();
        System.out.print("Insertion Sort on d3: ");
        d3.insertionSort();
        d3.printAll();

        d1.printAll();
        System.out.print("Bubble sort: ");
        d3.bubbleSort();
        d3.printAll();

        MyData d4 = new MyData(60);
        d1.cloneTo(d4);
        d4.printAll();
        System.out.print("Bubble Sort find min on d4: ");
        d4.bubbleSort();
        d4.printAll();

        MyData d5 = new MyData(60);
        d1.cloneTo(d5);
        d5.printAll();
        System.out.print("Bubble Sort find max on d5: ");
        d5.bubbleSort();
        d5.printAll();

        MyData d6 = new MyData(60);
        d1.cloneTo(d6);
        d6.printAll();
        System.out.print("Quicksort on d6: ");
        d6.quickSort();
        d6.printAll();

        MyData d7 = new MyData(60);
        d1.cloneTo(d7);
        d7.printAll();
        System.out.print("Mergesort on d7: ");
        d7.mergeSort(0, d7.size-1);
        d7.printAll();

        MyData d8 = new MyData(60);
        d1.cloneTo(d8);
        d8.printAll();
        System.out.print("Radixsort on d8: ");
        d8.radixSort();
        d8.printAll();
        System.out.println("Eaint Myat Noe. 68130500849");
    }
    
}
