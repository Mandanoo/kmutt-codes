import java.util.Scanner;

public class Q1 {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int year = scanner.nextInt();

        // Calculate century
        int century = (year - 1) / 100 + 1;

        // Determine suffix
        String suffix;
        if (century % 100 >= 11 && century % 100 <= 13) {
            suffix = "th";
        } else {
            switch (century % 10) {
                case 1:
                    suffix = "st";
                    break;
                case 2:
                    suffix = "nd";
                    break;
                case 3:
                    suffix = "rd";
                    break;
                default:
                    suffix = "th";
            }
        }

        // Output result
        System.out.println(century + suffix);

        scanner.close();
    }
}

