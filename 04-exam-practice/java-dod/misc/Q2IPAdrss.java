import java.util.Scanner;

public class Q2IPAdrss {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String ip = sc.nextLine().trim();
        String[] str = ip.split("\\.");

        boolean isValid = (str.length == 4);

        for (int i = 0; isValid && i < 4; i++) {
            String p = str[i];

            if (p.length() == 0) {
                isValid = false;
                break;
            }

            try {
                int num = Integer.parseInt(p);

                if (num < 0 || num > 255) {
                    isValid = false;
                    break;
                }

            } catch (NumberFormatException e) {
                isValid = false;
                break;
            }
        }

        System.out.print(isValid ? "Valid" : "Invalid");
        sc.close();
    }
}