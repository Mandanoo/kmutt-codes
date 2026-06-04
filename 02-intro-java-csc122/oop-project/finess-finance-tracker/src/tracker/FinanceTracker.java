package tracker;

import java.util.Scanner;
import transaction.Expense;
import transaction.Income;
import transaction.Investment;
import transaction.SavingGoal;
import transaction.Transaction;
import user.User;

public class FinanceTracker {
    private Scanner scanner;

    public FinanceTracker() {
        scanner = new Scanner(System.in);
    }

    public FinanceTracker(Scanner scanner) {
        this.scanner = scanner;
    }

    public void run(User user) {
        user.printWelcome();

        boolean running = true;

        while (running) {
            printMainMenu();
            String choice = scanner.nextLine();

            if (choice.equals("1")) {
                addTransaction(user);
            } else if (choice.equals("2")) {
                viewDashboard(user);
            } else if (choice.equals("3")) {
                viewAllTransactions(user);
            } else if (choice.equals("4")) {
                addDemoTransactions(user);
            } else if (choice.equals("0")) {
                running = false;
                System.out.println("Goodbye, " + user.getName() + "!");
            } else {
                System.out.println("Invalid choice. Please try again.");
            }
        }
    }

    private void printMainMenu() {
        System.out.println();
        System.out.println("========== FinNess Menu ==========");
        System.out.println("[1] Add Transaction");
        System.out.println("[2] View Dashboard");
        System.out.println("[3] View All Transactions");
        System.out.println("[4] Add Demo Transactions");
        System.out.println("[0] Exit");
        System.out.print("Choose an option: ");
    }

    private void addTransaction(User user) {
        System.out.println();
        System.out.println("Choose transaction type:");
        System.out.println("[1] Income");
        System.out.println("[2] Expense");
        System.out.println("[3] Saving Goal");
        System.out.println("[4] Investment");
        System.out.print("Type: ");

        String typeChoice = scanner.nextLine();

        if (typeChoice.equals("1")) {
            System.out.print("Income description: ");
            String description = scanner.nextLine();

            System.out.print("Source: ");
            String source = scanner.nextLine();

            double amount = readDouble("Income amount: ");

            System.out.print("Date: ");
            String date = scanner.nextLine();

            user.addTransaction(new Income(description, amount, date, source));
        } else if (typeChoice.equals("2")) {
            System.out.print("Expense description: ");
            String description = scanner.nextLine();

            System.out.print("Category: ");
            String category = scanner.nextLine();

            System.out.print("Priority: ");
            String priority = scanner.nextLine();

            double amount = readDouble("Expense amount: ");

            System.out.print("Date: ");
            String date = scanner.nextLine();

            user.addTransaction(new Expense(description, amount, date, category, priority));
        } else if (typeChoice.equals("3")) {
            System.out.print("Goal name: ");
            String description = scanner.nextLine();

            double targetAmount = readDouble("Target amount: ");
            double currentSaved = readDouble("Already saved: ");
            double amount = readDouble("Monthly contribution: ");

            System.out.print("Date: ");
            String date = scanner.nextLine();

            user.addTransaction(new SavingGoal(description, amount, date, targetAmount, currentSaved));
        } else if (typeChoice.equals("4")) {
            System.out.print("Investment description: ");
            String description = scanner.nextLine();

            System.out.print("Asset name: ");
            String assetName = scanner.nextLine();

            double amount = readDouble("Amount invested: ");

            double returnRate = readDouble("Return rate as decimal (0.12 for 12%): ");

            System.out.print("Date: ");
            String date = scanner.nextLine();

            user.addTransaction(new Investment(description, amount, date, assetName, returnRate));
        } else {
            System.out.println("Invalid transaction type.");
        }
    }

    private void viewDashboard(User user) {
        double income = user.getTotalIncome();
        double expenses = user.getTotalExpenses();
        double saved = user.getTotalSaved();
        double invested = user.getTotalInvested();
        double availableCash = income - expenses - saved - invested;

        System.out.println();
        System.out.println("========== SUMMARY ==========");
        System.out.printf("Income:           +$%.2f%n", income);
        System.out.printf("Expenses:         -$%.2f%n", expenses);
        System.out.printf("Planned Saving:   -$%.2f%n", saved);
        System.out.printf("Amount Invested:  -$%.2f%n", invested);
        System.out.println("-------------------------------");
        System.out.printf("Available Cash:   $%.2f%n", availableCash);
        System.out.println("Spend Bar:        " + buildSpendBar(expenses, income));
    }

    private void addDemoTransactions(User user) {
        System.out.println();
        System.out.println("Adding demo transactions...");

        user.addTransaction(new Income("Monthly salary", 5000, "21/3/2026", "Part-time teaching"));
        user.addTransaction(new Expense("Treating friend", 2000, "22/3/2026", "Food", "Optional"));
        user.addTransaction(new SavingGoal("New Laptop", 50, "23/3/2026", 4500, 200));
        user.addTransaction(new Investment("ETF investment", 2000, "24/3/2026", "S&P 500 ETF", 0.12));

        System.out.println("Demo transactions added. Choose [2] to view Summary or [3] to view details.");
    }

    private void viewAllTransactions(User user) {
        System.out.println();
        System.out.println("========== ALL TRANSACTIONS ==========");

        if (user.getTransactions().isEmpty()) {
            System.out.println("No transactions recorded yet.");
            return;
        }

        for (Transaction t : user.getTransactions()) {
            // Inheritance in action: parent reference calls the child's overridden display() method.
            t.display();
            System.out.println();
        }
    }

    private double readDouble(String prompt) {
        while (true) {
            System.out.print(prompt);
            String input = scanner.nextLine();

            try {
                return Double.parseDouble(input);
            } catch (NumberFormatException e) {
                System.out.println("Please enter a valid number.");
            }
        }
    }

    private String buildSpendBar(double expenses, double income) {
        int barWidth = 20;

        if (income <= 0) {
            return "[                    ] no income yet";
        }

        double ratio = expenses / income;
        int filled = (int) Math.round(Math.min(ratio, 1.0) * barWidth);
        String bar = "[";

        for (int i = 0; i < barWidth; i++) {
            if (i < filled) {
                bar += "=";
            } else {
                bar += " ";
            }
        }

        bar += "]";

        if (ratio > 1) {
            return bar + " over income";
        }

        return bar + " " + String.format("%.1f", ratio * 100) + "%";
    }
}
