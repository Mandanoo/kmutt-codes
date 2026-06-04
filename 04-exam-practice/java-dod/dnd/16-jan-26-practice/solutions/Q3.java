import java.util.*;

public class Q3 {
    public static void main (String [] args) {
        Scanner sc = new Scanner(System.in);
        int row = sc.nextInt();
        int col = sc.nextInt();
        int[][] arr = new int[row][col];
        
        for(int i = 0; i < row; i++){
            for(int j = 0; j < col; j++){
                arr[i][j] = sc.nextInt();
            }
        }
        
        int rowN = sc.nextInt();
        int colN = sc.nextInt();
        
        
        int [][] direction = {
            {0,0},
            {0, -1},
            {0, 1},
            {-1, 0},
            {1,0}
        };
        
        for (int[] d : direction){
            int dr = rowN + d[0];
            int dc = colN + d[1];
            
            if (dr >= 0 && dr < row && dc >= 0 && dc < col){
                arr[dr][dc] = 1 - arr[dr][dc];
            }
        }
        
        for(int i = 0; i < row; i++){
            for(int j = 0; j < col; j++){
                System.out.print(arr[i][j] + " ");
            }
        }
        
    }
}