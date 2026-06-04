package transaction;

public class Transaction {
    private String description;
    private double amount;
    private String date;

    public Transaction(String description, double amount, String date) {
        this.description = description;
        this.amount = amount;
        this.date = date;
    }

    public String getDescription() {
        return description;
    }

    public double getAmount() {
        return amount;
    }

    public String getDate() {
        return date;
    }

    public boolean validate() {
        boolean isValid = amount > 0 && description != null && !description.trim().isEmpty();

        if (isValid) {
            System.out.println("Transaction is valid.");
        } else {
            System.out.println("Transaction is invalid. Amount must be positive and description cannot be empty.");
        }

        return isValid;
    }

    public void printHeader() {
        System.out.println("----------------------------------------");
        System.out.println(getClass().getSimpleName() + " Transaction");
        System.out.println("----------------------------------------");
    }

    public String getSummary() {
        return description + "  $" + String.format("%.2f", amount) + "  (" + date + ")";
    }

    public void display() {
        printHeader();
        System.out.println(getSummary());
    }
}
