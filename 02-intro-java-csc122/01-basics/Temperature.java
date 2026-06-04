import java.util.Scanner;

public class Temperature {
    public static void main (String []args){
        Scanner sc= new Scanner(System.in);
        float farenheit = sc.nextFloat();
        float celsius = sc.nextFloat();
        float converted = (celsius * 9 / 5) + 32;
        
       
        if (converted > farenheit){
            System.out.print("Lower");
        }
        else if (converted < farenheit){
            System.out.print("Higher");
        }
        else if (converted == farenheit) {
            System.out.print("Same");
        }

    }
    
}
