package user;

import java.util.ArrayList;

import transaction.Expense;
import transaction.Income;
import transaction.Investment;
import transaction.SavingGoal;
import transaction.Transaction;

public class User {
    private String name;
    private ArrayList<Transaction> transactions;

    public User(String name) {
        this.name = name;
        this.transactions = new ArrayList<Transaction>();
    }

    public void addTransaction(Transaction t) {
        if (t.validate()) {
            transactions.add(t);
            System.out.println("[OK] Added: " + t.getSummary());
        } else {
            System.out.println("[X] Transaction rejected");
        }
    }

    public ArrayList<Transaction> getTransactions() {
        return transactions;
    }

    public String getName() {
        return name;
    }

    public double getTotalIncome() {
        double total = 0;

        for (Transaction t : transactions) {
            if (t instanceof Income) {
                total += t.getAmount();
            }
        }

        return total;
    }

    public double getTotalExpenses() {
        double total = 0;

        for (Transaction t : transactions) {
            if (t instanceof Expense) {
                total += t.getAmount();
            }
        }

        return total;
    }

    public double getTotalSaved() {
        double total = 0;

        for (Transaction t : transactions) {
            if (t instanceof SavingGoal) {
                total += t.getAmount();
            }
        }

        return total;
    }

    public double getTotalInvested() {
        double total = 0;

        for (Transaction t : transactions) {
            if (t instanceof Investment) {
                total += t.getAmount();
            }
        }

        return total;
    }

    public void printWelcome() {
        System.out.println("========================================");
        System.out.println(" Welcome to FinNess, " + name + "!");
        System.out.println("========================================");
    }
}
