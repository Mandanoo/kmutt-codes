import java.util.Scanner;

public class LG3TargetNumArr {
    public static void main (String [] args){
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] input = new int[n];
        for(int i = 0; i < n; i++){
            input[i] = sc.nextInt();
        }
        int target = sc.nextInt();
        
        int index = 0;
        boolean found = false;
        for(int i = 0; i < n; i++){
          if(input[i] == target){
            found = true;
            index += i;
          }
        }
        


        if(found) {
        System.out.print("Index of Target: " + index);
        } else {
            System.out.print(-1);
        }
    }
}
