import java.util.Scanner;
public class PatternCube {
    public static void main(String []args){
        Scanner sc= new Scanner(System.in);
        int n=sc.nextInt();
        int totallines= 2*n - 1;
        /* for (int i=0; i < totallines; i++){
            for(int j=0; j < totallines -1; j++){
                if (i == j){
                    System.out.print("*");
                }
                else{
                    System.out.print("-");
                }
                
            }
            System.out.println();
        } */
        for (int i = 0; i < n; i++) {
            // Left stars
            for (int j = 0; j < n - i; j++) {
                System.out.print("*");
            }

            // Middle underscores
            for (int j = 0; j < i * 2; j++) {
                System.out.print("_");
            }

            // Right stars
            for (int j = 0; j < n - i; j++) {
                System.out.print("*");
            }

            System.out.println(); // Move to next line
    }
}
}
