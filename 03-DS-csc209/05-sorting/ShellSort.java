public class ShellSort {
    public static int[] shellSort(int[] arr){
        for(int gap = arr.length / 2; gap > 0; gap = gap / 2){
            for(int i = gap; i < arr.length; i++) {
                int insertedData = arr[i];
                int j;
                for(j = i - gap; j >= 0 && arr[j] > insertedData; j = j - gap) {
                    arr[j + gap] = arr[j];
                }

                arr[j + gap] = insertedData;
            }
        }

        return arr;
    }
}