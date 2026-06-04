import java.util.Scanner;

public class Q42 {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Grid size
        int SIZE = 10;
        boolean[][] destroyed = new boolean[SIZE][SIZE];

        // Number of bombs
        int bombs = sc.nextInt();

        for (int i = 0; i < bombs; i++) {
            // Input is 1-based
            int row = sc.nextInt() - 1;
            int col = sc.nextInt() - 1;

            // Destroy current cell and all 8 adjacent cells
            for (int dr = -1; dr <= 1; dr++) {
                for (int dc = -1; dc <= 1; dc++) {
                    int nr = row + dr;
                    int nc = col + dc;

                    // Check boundaries
                    if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) {
                        destroyed[nr][nc] = true;
                    }
                }
            }
        }

        // Count destroyed cells
        int count = 0;
        for (int i = 0; i < SIZE; i++) {
            for (int j = 0; j < SIZE; j++) {
                if (destroyed[i][j]) {
                    count++;
                }
            }
        }

        // Output result
        System.out.println(count);

        sc.close();
    }
}
