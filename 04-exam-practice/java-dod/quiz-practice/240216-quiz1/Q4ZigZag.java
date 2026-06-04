import java.util.Scanner;

public class Q4ZigZag {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int m = sc.nextInt(); // rows
        int n = sc.nextInt(); // cols

        int[][] a = new int[m][n];

        int val = 1;

        // d = diagonal number (row + col)
        for (int d = 0; d <= (m - 1) + (n - 1); d++) {

            if (d % 2 == 0) {
                // even diagonal: go up-right
                int r = Math.min(d, m - 1);
                int c = d - r;

                while (r >= 0 && c < n) {
                    a[r][c] = val++;
                    r--;
                    c++;
                }
            } else {
                // odd diagonal: go down-left
                int c = Math.min(d, n - 1);
                int r = d - c;

                while (c >= 0 && r < m) {
                    a[r][c] = val++;
                    r++;
                    c--;
                }
            }
        }

        // print matrix
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(a[i][j] + " ");
            }
            System.out.println();
        }

        sc.close();
    }
}
