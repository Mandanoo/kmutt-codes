package transaction;

public class Investment extends Transaction {
    private String assetName;
    private double returnRate;

    public Investment(String description, double amount, String date, String assetName, double returnRate) {
        super(description, amount, date);
        this.assetName = assetName;
        this.returnRate = returnRate;
    }

    public void calculateReturn() {
        double projectedReturn = getAmount() * returnRate;
        double totalValue = getAmount() + projectedReturn;

        System.out.println("Asset:            " + assetName);
        System.out.printf("Amount invested:  $%.2f%n", getAmount());
        System.out.printf("Expected return:  %.2f%%%n", returnRate * 100);
        System.out.printf("Projected gain:   +$%.2f%n", projectedReturn);
        System.out.printf("Total value:      $%.2f%n", totalValue);
    }

    @Override
    public String getSummary() {
        return "[INV] " + getDescription()
                + "\nAsset: " + assetName
                + "\nInvested: $" + String.format("%.2f", getAmount())
                + "\nExpected Return: " + String.format("%.2f", returnRate * 100) + "%"
                + "\nDate: " + getDate();
    }

    @Override
    public void display() {
        System.out.println("+------------------------------------+");
        System.out.printf("|  %-32s  |%n", "INVESTMENT TRACKED");
        System.out.printf("|  %-32s  |%n", "Asset: " + assetName);
        System.out.printf("|  %-32s  |%n", "Amount: $" + String.format("%.2f", getAmount()));
        System.out.printf("|  %-32s  |%n", "Return: " + String.format("%.2f", returnRate * 100) + "%");
        System.out.printf("|  %-32s  |%n", "Trend: / / / UP");
        System.out.printf("|  %-32s  |%n", "Date: " + getDate());
        System.out.println("+------------------------------------+");
    }
}
