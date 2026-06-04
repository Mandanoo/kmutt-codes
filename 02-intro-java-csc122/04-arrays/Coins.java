import java.util.Scanner;

public class Coins {
    public static void main(String [] args){
      Scanner sc= new Scanner(System.in);
      
      int amount = sc.nextInt();
      int [] coins = {10, 5, 2, 1};

      for(int i = 0; i < coins.length; i++){
        int count = amount / coins[i];
        amount = amount % coins[i];
        System.out.println(coins[i] + ": " + count);
      }
    }
}
