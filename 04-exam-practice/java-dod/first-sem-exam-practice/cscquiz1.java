import java.util.Scanner;

public class cscquiz1 {
    public static void main (String [] args){
        Scanner sc= new Scanner(System.in);
        long input = sc.nextLong();

        long minutesInDay = 24 * 60;
        long minutesInYear = 365 * minutesInDay;

        long years = input / minutesInYear;
        long remaining = input % minutesInYear;
        long days = remaining / minutesInDay;

        System.out.print(years + " " + days);

        sc.close();
    }
    
}
