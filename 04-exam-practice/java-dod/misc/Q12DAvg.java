import java.util.Scanner;

public class Q12DAvg {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int threshold = sc.nextInt();

        int[][] arr = new int[10][10];

        // Read 10 x 10 input
        for (int i = 0; i < 10; i++) {
            for (int j = 0; j < 10; j++) {
                arr[i][j] = sc.nextInt();
            }
        }

        int[][] result = new int[10][10];

        // Process each cell
        for (int row = 0; row < 10; row++) {
            for (int col = 0; col < 10; col++) {

                int sum = 0;
                int count = 0;

                // Check 8 surrounding neighbors
                for (int r = row - 1; r <= row + 1; r++) {
                    for (int c = col - 1; c <= col + 1; c++) {

                        // Skip the cell itself
                        if (r == row && c == col) {
                            continue;
                        }

                        // Handle edges and corners
                        if (r >= 0 && r < 10 && c >= 0 && c < 10) {
                            sum += arr[r][c];
                            count++;
                        }
                    }
                }

                int average = sum / count;
                int difference = Math.abs(arr[row][col] - average);

                if (difference < threshold) {
                    result[row][col] = average;
                } else {
                    result[row][col] = arr[row][col];
                }
            }
        }

        // Print result
        for (int i = 0; i < 10; i++) {
            for (int j = 0; j < 10; j++) {
                System.out.print(result[i][j] + " ");
            }
            System.out.println();
        }

        sc.close();
    }
}
