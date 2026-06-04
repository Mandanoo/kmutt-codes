import java.util.Scanner;

public class minmax {
    public static void main(String [] args){
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int [] input = new int[n];

        for(int i = 0; i < n; i++){
            input[i] = sc.nextInt();
        }
        
        int max = Integer.MIN_VALUE;
        int min = input[0];

        for(int i = 0; i < n; i++){
            if (input[i] > max){
                max = input[i];
            }
        }
    
        for(int i = 0; i < n; i++){
        if (input[i] < min){
                min = input[i];
            }
        }

        System.out.print(max + " " + min);
    }
}
