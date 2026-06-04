import java.util.Arrays;

public class BubbleSort {
    public static void main (String [] args){
        int[] arr = {2, 3, 1, 4, 9};
        int [] arr2 = Arrays.copyOf(arr, arr.length);
        bubbleSortLTOR(arr);
        
        for(int i = 0; i < arr.length; i++){
            System.out.print(arr[i]);
        }
        
        System.out.println();
        
        bubbleSortRTOL(arr2);
        for(int i = 0; i < arr.length; i++){
            System.out.print(arr2[i]);
        }
    
        
    }
    
    public static int[] bubbleSortLTOR(int [] arr) {
        int n = arr.length;
        boolean swapped = true;
        
        while(swapped){
            swapped = false;
        
        
        for(int i = 1; i < n; i++){
            if(arr[i - 1] > arr[i]){
                swapped = true;
                
                int temp = arr[i- 1];
                arr[i - 1] = arr[i];
                arr[i] = temp;
            }
        }
        n--;
        
        }
        return arr;
        
    }
    
    public static int[] bubbleSortRTOL(int[] arr){
        int n = 0;
        boolean swapped = true;
        
        while(swapped) {
            swapped = false;
            
            for(int i = arr.length - 1; i > n; i--){
                if(arr[i-1] > arr[i]){
                    swapped = true;
                    
                    int temp = arr[i-1];
                    arr[i-1] = arr[i];
                    arr[i] = temp;
                }
            }
            n++;
        }
        
        return arr;
    }


}