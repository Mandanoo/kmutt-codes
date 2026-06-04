import java.util.Scanner;

public class cscquiz1JohnWick {
    public static void main (String [] args){
        Scanner sc= new Scanner(System.in);
        String input = sc.nextLine().toLowerCase().replace(" ", "");
        if (input.length()< 1000){
        switch (input){
            case "monday": 
              System.out.println("Fortune : Purple\nUnfortunate : Red");
              break;
            case "tuesday":
              System.out.println("Fortune : Orange\nUnfortunate : Yellow, White");
              break;
            case "wednesday":
              System.out.println("Fortune : Black, Brown, Gray\nUnfortunate : Pink");
              break;
            case "thursday":
              System.out.println("Fortune : Red\nUnfortunate : Purple");
              break;
            case "friday" :
              System.out.println("Fortune : Pink\nUnfortunate : Black, Blue, Gray");
              break;
            case "saturday" :
              System.out.println("Fortune : Blue, Baby Blue\nUnfortunate : Green");
              break;
            case "sunday":
              System.out.println("Fortune : Green\nUnfortunate : Blue, Baby Blue");
              break;
            default: 
              System.out.print("Invalid is invalid.");
        }
        }
        else {
            return;
        }
    }
}
