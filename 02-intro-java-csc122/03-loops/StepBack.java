import java.util.Scanner;
public class StepBack {
  public static void main (String [] args){
    Scanner sc=new Scanner(System.in);
    int a = sc.nextInt();
    int b = sc.nextInt();
    int max = Math.max(a, b);
    int min = Math.min(a, b);
    

    for (int i= max; i >= min; i--){

        for (int j= max; j >= i; j--){
          System.out.print(j + " ");
        }
    }
    
  }    
}
