public class RadixSort {

    public static int[] radixSort(int[] arr) {
        if(arr == null || arr.length <= 1) return arr;

        int max = getMax(arr);

        for(int factor = 1; max / factor > 0; factor = factor * 10) {
            countingSortByDigit(arr, factor);
        }

        return arr;
    }

    public static int getMax(int[] arr) {
        int max = arr[0];

        for(int i = 1; i < arr.length; i++) {
            if(arr[i] > max) {
                max = arr[i];
            }
        }

        return max;
    }

    public static void countingSortByDigit(int[] arr, int factor) {
        int[] result = new int[arr.length];
        int[] count = new int[10];

        for(int i = 0; i < arr.length; i++) {
            int digit = (arr[i] / factor) % 10;
            count[digit]++;
        }

        for(int i = 1; i < count.length; i++) {
            count[i] = count[i] + count[i - 1];
        }

        for(int i = arr.length - 1; i >= 0; i--) {
            int digit = (arr[i] / factor) % 10;
            result[count[digit] - 1] = arr[i];
            count[digit]--;
        }

        for(int i = 0; i < arr.length; i++) {
            arr[i] = result[i];
        }
    }
}
