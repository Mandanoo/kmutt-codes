package transaction;

public class SavingGoal extends Transaction {
    private double targetAmount;
    private double currentSaved;

    public SavingGoal(String description, double amount, String date, double targetAmount, double currentSaved) {
        super(description, amount, date);
        this.targetAmount = targetAmount;
        this.currentSaved = currentSaved;
    }

    public void calculateProgress() {
        double percent = (currentSaved / targetAmount) * 100;
        String progressBar = buildProgressBar(percent);
        double remainingAmount = targetAmount - currentSaved;
        double monthsRemaining = remainingAmount / getAmount();

        if (monthsRemaining < 0) {
            monthsRemaining = 0;
        }

        System.out.println("Goal: " + getDescription());
        System.out.printf("$%.2f %s %.1f%%%n", targetAmount, progressBar, percent);
        System.out.printf("Saved: $%.2f of $%.2f%n", currentSaved, targetAmount);
        System.out.printf("Estimated months remaining: %.1f%n", monthsRemaining);
    }

    @Override
    public String getSummary() {
        return "[SAV] " + getDescription()
                + "\nTarget: $" + String.format("%.2f", targetAmount)
                + "\nSaved: $" + String.format("%.2f", currentSaved)
                + "\nMonthly: $" + String.format("%.2f", getAmount())
                + "\nDate: " + getDate();
    }

    @Override
    public void display() {
        double percent = (currentSaved / targetAmount) * 100;
        String progressBar = buildProgressBar(percent);

        System.out.println("+------------------------------------+");
        System.out.printf("|  %-32s  |%n", "SAVING GOAL");
        System.out.printf("|  %-32s  |%n", getDescription());
        System.out.printf("|  %-32s  |%n", "Target: $" + String.format("%.2f", targetAmount));
        System.out.printf("|  %-32s  |%n", "Saved: $" + String.format("%.2f", currentSaved));
        System.out.printf("|  %-32s  |%n", progressBar + " " + String.format("%.1f", percent) + "%");
        System.out.printf("|  %-32s  |%n", "Monthly: $" + String.format("%.2f", getAmount()));
        System.out.printf("|  %-32s  |%n", "Date: " + getDate());
        System.out.println("+------------------------------------+");
    }

    private String buildProgressBar(double percent) {
        int filledBars = (int) (percent / 10);

        if (filledBars > 10) {
            filledBars = 10;
        }

        String progressBar = "[";

        for (int i = 0; i < 10; i++) {
            if (i < filledBars) {
                progressBar += "=";
            } else if (i == filledBars && percent < 100) {
                progressBar += ">";
            } else {
                progressBar += " ";
            }
        }

        progressBar += "]";
        return progressBar;
    }
}
