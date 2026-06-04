import java.util.Scanner;

import tracker.FinanceTracker;
import user.User;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter your name: ");
        String name = scanner.nextLine();

        User user = new User(name);
        FinanceTracker financeTracker = new FinanceTracker(scanner);
        financeTracker.run(user);
    }
}
