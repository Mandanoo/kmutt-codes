import java.util.*;

public class PRIMENUMBER {
    public static void main (String [] args){
        Scanner sc= new Scanner(System.in);
    
        System.out.print("Enter a number: ");
        int n = sc.nextInt();
        int [] arr = new int [n];

        for (int i = 1; i <= n; i++){
          arr[i - 1] = i; 
        }

        for(int num : arr){
          boolean isPrime = true;
          if (num <= 1){
            isPrime = false;
          }
          else{
            for (int i = 2; i*i <= num; i++){
                if (num % i == 0){
                    isPrime = false;
                    break;
                }
            }
          }
        if(isPrime){
            System.out.print(num + " ");
        }

        }

    
    }
    
}
