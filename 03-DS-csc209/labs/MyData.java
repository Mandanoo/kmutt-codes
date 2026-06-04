public class MyData {
    int[] data; int size;
    MyData (int capacity){
        data = new int[capacity];
        size = 0 ;
    }
    MyData (){
        this(100);
    }
    int add(int newValue){
        data[size] = newValue;
        size++;
        return size;
    }

    public void insertionSort(){
        for(int i = 1; i < size; i++){ 
            int insertedData = data[i];
            int j;
            for(j = i - 1; j >= 0 && data[j] > insertedData; j--){
                if(data[j] > insertedData){
                    data[j+1] = data[j];
                }
            }
            data[j + 1] = insertedData;
        }
    }

    public void selectionSort(){
        for(int i = 0; i < size - 1; i++){ 
            int smallestIndex = i;
            for(int j = i + 1; j < size; j++){
                if(data[j] < data[smallestIndex]){
                    smallestIndex = j;
                }
            }
            swap(i, smallestIndex);
        }
    }

    public void bubbleSort(){ //lighter go up (to 0)
        for(int i = 0; i < size - 1; i++){
            for(int j = size - 1; j > i; j--){
                if(data[j] < data[j - 1]){
                    swap(j, j-1);
                }
            }
        }
    }

    public void bubbleSortmax(){ //heavier go down to (size - 1)
        for(int i = 0; i < size - 1; i++){
            for(int j = 0; j < size - 1 - i; j++){
                if(data[j] > data[j + 1]){
                    swap(j, j+1);
                }
            }
        }
    }

    public void shellSort(){
        for(int gap = size / 2; gap > 0; gap = gap / 2){
            for(int i = gap; i < size; i++){
                int insertedData = data[i];
                int j;
                for(j = i - gap; j >= 0 && data[j] > insertedData; j = j - gap){
                    data[j + gap] = data[j];
                }
                data[j + gap] = insertedData;
            }
        }
    }

    public void quickSort(){
        quickSort(0, size - 1);
    }

    private void quickSort(int left, int right){
        if(left < right){
            int pivotIndex = partition(left, right);
            quickSort(left, pivotIndex - 1);
            quickSort(pivotIndex + 1, right);
        }
    }

    private int partition(int left, int right){
        int pivot = data[right];
        int i = left - 1;

        for(int j = left; j < right; j++){
            if(data[j] <= pivot){
                i++;
                swap(i, j);
            }
        }
        swap(i + 1, right);
        return i + 1;
    }

    
    void printAll() {
        String s = "";

        for(int i = 0; i < size; i++){
          s += data[i] + " ";              
        }
        System.out.println(s);
    }

    public void swap(int indexI, int indexJ){
        int temp = data[indexI];
        data[indexI] = data[indexJ];
        data[indexJ] = temp;
    }


     public void cloneTo (MyData d){
        for(int i = 0; i < size; i++){ 
            d.add(data[i]);
        }
    }

    public void radixSort(){
        int radix = 10;
        int digits = 5;
        ourQueue[] q = new ourQueue[10]; //new array (of queues)
        for(int i = 0; i < radix; i++){
            q[i] = new ourQueue(30);
        }
        int factor = 1;
        for(int pass = 1; pass <= digits;  factor *= radix, pass++) {
            //send data to proper q
            for(int datai = 0; datai < size; datai++){
                q[(data[datai]/factor) % radix].enqueue(data[datai]);
            }

            //deqeue from q[0] to q[9]. put them back to data
            int datai = 0;
            for(int i =0; i < radix; i++) {
                while( !q[i].isEmpty() ){
                    data[datai++] = q[i].dequeue();
                }
            }
        }
    }


    public void mergeSort(int first, int last){
        if (first < last){
            int mid = (first+last) / 2;
            mergeSort(first, mid);
            mergeSort(mid + 1, last);
            merge(first, last);
        }
    }

    public void merge(int first, int last){
        int [] result = new int[last-first+1];
        int mid = (first+last)/2;
        int iResult = 0;
        int left = first;
        int right = mid+1;
        while (left <= mid && right <= last){
            if( data[left] < data[right]) {
                result[iResult] = data[left];
                iResult++; left++;
            } else {
                result[iResult] = data[right];
                iResult++; right++;
            }
        }

        while(left <= mid){
            result[iResult] = data[left];            iResult++;  left++;
        }

        while(right <= last) {
            result[iResult] = data[right];           iResult++; right++;
        }

        for(iResult = 0; iResult < last - first + 1; iResult++){
            data[first + iResult] = result[iResult];
        }


    }


}
