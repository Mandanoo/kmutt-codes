import java.util.Scanner;

public class LG3PrimeNumber {
    public static void main (String [] args){
      Scanner sc = new Scanner(System.in);
      int n = sc.nextInt();
      int [] arr = new int[n];

      for(int i = 1; i < n; i++){
        arr[i - 1] = i;
      }

      for(int i = 0; i < arr.length; i++){
        for(int j = 2; j * j <= arr[i]; j++){
            if(arr[i] <= 1){
                arr[i] = 0;
            }
            else if(arr[i] % j == 0){
                arr[i] = 0;
            }
        }
      }
      
      for(int i = 1; i < n; i++){
        if(arr[i] != 0){
          System.out.print(arr[i] + " ");
        }
      }

    }
}
