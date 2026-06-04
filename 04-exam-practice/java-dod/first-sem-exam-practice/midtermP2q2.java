import java.util.Scanner;
public class midtermP2q2 {
  public static void main(String [] args){
    Scanner sc= new Scanner(System.in);
    System.out.print("Enter a, b, c: ");
    double a = sc.nextDouble();
    double b = sc.nextDouble();
    double c = sc.nextDouble();
    double discriminant = (b*b) - (4*a*c);
    if (discriminant > 0){
        double r1= ((-b) + Math.pow(discriminant, 0.5)) /(2*a);
        double r2= ((-b) - Math.pow(discriminant, 0.5)) /(2*a);
        System.out.printf("The equation has two roots %.5f and %.5f", r1,r2);
    } 
    else if (discriminant == 0){
        double r3 = -b/(2*a);
        System.out.printf("The equation has one root %.5f", r3);
    }
    else {
        System.out.printf("The equation has no real roots.");
    }   
  }    
}
