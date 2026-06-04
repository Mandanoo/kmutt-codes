// Online Java Compiler
// Use this editor to write, compile and run your Java code online
import java.util.*;

class Q3MineSweeper {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int bombs = sc.nextInt();
        int [][] matrix = new int [20][20];
        
        
        int [][] directions = {{0, 1}, {0, -1}, {1, 0
        }, {-1, 0}, {1, 1}, {-1, -1}, {1, -1}, {-1, 1}};
        
        for(int i = 0; i < bombs; i++){
            int row = sc.nextInt();
            int col = sc.nextInt();
        
            if(matrix[row][col] == -1) continue;
            matrix[row][col] = -1;
            
            for(int[] d: directions){
                int dr = row + d[0];
                int dc = col + d[1];
        
                if(dr < 0 || dr >= 20 || dc < 0 || dc >= 20) continue;
                
                if(matrix[dr][dc] == -1) continue;
                matrix[dr][dc] += 1;
            
            
            }
            
        }
        
        for(int i = 0; i < 20; i++){
            for(int j = 0; j < 20; j++){
                System.out.print(matrix[i][j] + " ");
            }
            System.out.println();
        }
        
}
}