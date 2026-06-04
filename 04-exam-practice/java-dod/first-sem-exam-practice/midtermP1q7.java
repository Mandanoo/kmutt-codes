import java.util.Scanner;
public class midtermP1q7 {
    public static void main(String [] args){
        Scanner scanner= new Scanner(System.in);
        
        System.out.print("Enter point 1 (latitude and longitude) in degrees: ");
        double x1= scanner.nextDouble();
        double y1= scanner.nextDouble();
        System.out.print("Enter point 2 (latitude and longitude) in degrees: ");
        double x2= scanner.nextDouble();
        double y2= scanner.nextDouble();
        
        double newx1= Math.toRadians(x1);
        double newy1= Math.toRadians(y1);
        double newx2= Math.toRadians(x2);
        double newy2= Math.toRadians(y2);

        double d= (6371.01* Math.acos(Math.sin(newx1)*Math.sin(newx2) + Math.cos(newx1)*Math.cos(newx2)*Math.cos(newy1 - newy2)));
        
        System.out.println("The distance between the two points is "+ d +"km");
        scanner.close();
    }

}
