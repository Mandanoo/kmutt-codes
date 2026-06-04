import java.util.Scanner;
public class patterns {
  public static void main(String [] args){
    Scanner sc= new Scanner(System.in);
    int input= sc.nextInt();
    
    for (int i=1; i<= input; i++){
        for (int s = 1; s < input; s++){
            System.out.print("  ");
        }
         //descending numbers
        for (int num = i; num >= i; num--){
            System.out.print(num + " ");
        } 
        for (int num = 2; num <= i; num++){
            System.out.print(num + " ");
        }
        System.out.println();
      
    }
   
  } 
 
}
