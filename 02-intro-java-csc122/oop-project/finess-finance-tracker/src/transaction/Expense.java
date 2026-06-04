package transaction;

public class Expense extends Transaction {
    private String category;
    private String priority;

    public Expense(String description, double amount, String date, String category, String priority) {
        super(description, amount, date);
        this.category = category;
        this.priority = priority;
    }

    public void checkBudget(double budgetLimit) {
        if (getAmount() <= budgetLimit) {
            double remainingBudget = budgetLimit - getAmount();

            System.out.println("Expense is within budget.");
            System.out.printf("Remaining budget: $%.2f%n", remainingBudget);
        } else {
            double overBudget = getAmount() - budgetLimit;

            System.out.println("Expense is over budget.");
            System.out.printf("Over budget by: $%.2f%n", overBudget);
        }
    }

    @Override
    public String getSummary() {
        return "[EXP] " + getDescription() + "  -$" + String.format("%.2f", getAmount()) + "  (" + getDate() + ")";
    }

    @Override
    public void display() {
        System.out.println("+------------------------------------+");
        System.out.printf("|  %-32s  |%n", "EXPENSE RECORDED");
        System.out.printf("|  %-32s  |%n", getDescription());
        System.out.printf("|  %-32s  |%n", "Category: " + category);
        System.out.printf("|  %-32s  |%n", "Priority: " + priority);
        System.out.printf("|  %-32s  |%n", "-$" + String.format("%.2f", getAmount()));
        System.out.printf("|  %-32s  |%n", "Date: " + getDate());
        System.out.println("+------------------------------------+");
    }
}
