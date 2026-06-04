package transaction;

public class Income extends Transaction {
    private String source;

    public Income(String description, double amount, String date, String source) {
        super(description, amount, date);
        this.source = source;
    }

    public void calculateNetIncome() {
        double tax = getAmount() * 0.15;
        double netIncome = getAmount() - tax;

        System.out.printf("Gross:        $%.2f%n", getAmount());
        System.out.printf("Tax (15%%):   -$%.2f%n", tax);
        System.out.printf("Net Income:   $%.2f%n", netIncome);
    }

    @Override
    public String getSummary() {
        return "[INC] " + super.getSummary();
    }

    @Override
    public void display() {
        System.out.println("+------------------------------------+");
        System.out.printf("|  %-32s  |%n", "INCOME RECEIVED");
        System.out.printf("|  %-32s  |%n", getDescription());
        System.out.printf("|  %-32s  |%n", "Source: " + source);
        System.out.printf("|  %-32s  |%n", "+$" + String.format("%.2f", getAmount()));
        System.out.printf("|  %-32s  |%n", "Date: " + getDate());
        System.out.println("+------------------------------------+");
    }
}
