import java.util.Scanner;
    
public class midtermP1q9{
    public static void main(String [] args){
        Scanner sc= new Scanner(System.in);
        System.out.print("Enter a decimal value (0 to 15): ");
        int input= sc.nextInt();
             
        char [] hexDigits= { '0', '1', '2','3','4','5','6','7', '8', '9', 'A', 'B', 'C',
        'D', 'E', 'F'};
             
        char hex= hexDigits[input];
        System.out.print("The hex value is "+ hex);
        sc.close();    
    }
          
}   

