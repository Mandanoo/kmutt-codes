import java.util.Scanner;
public class midtermP2q1 {
    public static void main(String [] args){
    Scanner sc= new Scanner(System.in);
    System.out.print("Enter today's day of the week: ");
    int today= sc.nextInt();
    System.out.print("Enter integer for future's day: ");
    int future= sc.nextInt();
    
    String today1 = "";
    String futureDayName = "";
    
    int futureDay = (today + future) % 7;

    switch (today){
        case 0 : today1 = "Sunday"; break;
        case 1 : today1 = "Monday"; break;
        case 2 : today1 = "Tuesday"; break;
        case 3 : today1 = "Wednesday"; break;
        case 4 : today1 = "Thursday"; break;
        case 5 : today1 = "Friday"; break;
        case 6 : today1 = "Saturday"; break;

    }

    switch (futureDay){
        case 0 : futureDayName = "Sunday"; break;
        case 1 : futureDayName = "Monday"; break;
        case 2 : futureDayName = "Tuesday"; break;
        case 3 : futureDayName = "Wednesday"; break;
        case 4 : futureDayName = "Thursday"; break;
        case 5 : futureDayName = "Friday"; break;
        case 6 : futureDayName = "Saturday"; break;
    }

    System.out.println("Today is "+ today1 + " and the future day is "+ futureDayName);
    }
}
