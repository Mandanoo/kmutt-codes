public class InsertionSort {

    public static void main(String[] args) {
        int[] arr = { 21,2, 10, 8, 1};

        insertionSort(arr);

        for (int i = 0; i < arr.length; i++) {
            System.out.println(arr[i]);
        }

    }

    public static int[] insertionSort(int [] arr){
        for(int i = 1; i < arr.length; i++){
            int j = i - 1;

            while(j >= 0 && arr[j + 1] < arr[j]){
                int temp = arr[j + 1];
                arr[j + 1] = arr[j];
                arr[j] = temp;
                j--;
            }
        }
        return arr;
    }
}
