import java.util.Scanner;
public class midtermP2q3 {
  public static void main(String [] args){
    Scanner scanner= new Scanner(System.in);
    System.out.print("Enter a three-digit integer:");
    String input = scanner.nextLine();
    String reversed= "";
    int length= input.length();

    for(int i= length-1; i >= 0; i--){
        char c= input.charAt(i);
        reversed += c;
    }
    if (input.equals(reversed)){
        System.out.print(reversed + " is a palindrome.");
    }
    else {
        System.out.print(reversed + " is NOT a palindrome.");
    }
    scanner.close();
  }    
}
