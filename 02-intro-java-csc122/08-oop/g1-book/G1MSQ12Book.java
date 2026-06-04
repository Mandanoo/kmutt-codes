import java.util.Scanner;

public class G1MSQ12Book {
    
    public static void main (String [] args){
        Scanner sc = new Scanner(System.in);
        String title = sc.nextLine();
        String author = sc.nextLine();
        double price = sc.nextDouble();
        int pages = sc.nextInt();
        double percent = sc.nextDouble();
        
        Book book = new Book(title, author, price, pages);
        book.displayInfo();
        book.applyDiscount(percent);
        System.out.printf("After %.1f%% discount: $%.2f%n", percent, book.getPrice());
        
    }
}
