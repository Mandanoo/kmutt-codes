import java.util.Scanner;

public class LG3MaxElement {
    public static void main (String [] args){
        Scanner sc= new Scanner(System.in);
        int n = sc.nextInt();
        int [] input = new int[n];
        
        for(int i = 0; i < n; i++) {
            input[i] = sc.nextInt();
        }
        int max = input[0];

        for(int i = 0; i < n; i++) {
            if(input[i] > max){
                max = input[i];
            }
        }

        System.out.print(max);
        
        /* for(int i = 0; i < n; i++) {
            input[i] = sc.nextInt();
        }
        Arrays.sort(input);
        System.out.print("Maximum Element: "+ input[n - 1]); */

    }
}
