// Online Java Compiler
// Use this editor to write, compile and run your Java code online
import java.util.*;

class Q7 {
    public static void main(String[] args) {
       Scanner sc = new Scanner(System.in);
       
       int rows = sc.nextInt();
       int cols = sc.nextInt();
       int [][] input = new int[rows][cols];
       int clicks = sc.nextInt();
       
       for(int i = 0; i < clicks; i++){
           int row =sc.nextInt();
           int col = sc.nextInt();
           
           int [][] directions = {{0,0}, {1, 0}, {-1, 0}, {0, 1},{0, -1}};
           
           for(int [] d : directions){
               int dr = row + d[0];
               int dc = col + d[1];
           
           if(dr >= 0 && dr < rows && dc >= 0 && dc < cols){
               input[dr][dc]++;
               if(input[dr][dc] > 3){
                   input[dr][dc] = 1;
               }
           } 
           
           }
       }
           
           for(int i = 0; i < rows; i++){
               for(int j = 0; j < cols; j++){
                 System.out.print(input[i][j]);
               }
               System.out.println();
           }
           
       sc.close();
    }
}
