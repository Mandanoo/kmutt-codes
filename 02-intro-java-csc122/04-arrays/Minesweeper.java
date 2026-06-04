import java.util.Scanner;

public class Minesweeper {
    public static void main (String [] args){
        Scanner sc = new Scanner(System.in);
        
        int [][] input = new int [20][20];
        
        int mines = sc.nextInt();
        
        for(int i = 0; i < mines; i++){
            int x = sc.nextInt();
            int y = sc.nextInt();
          
            if(input[x][y] != -1) input[x][y] = -1;
            if(x - 1 >= 0 && y < 20 && input[x - 1][y] != -1) input[x - 1][y]++;
            if(x < 20 && y - 1 >= 0 && input[x][y - 1] != -1) input[x][y - 1]++;
            if(x + 1 < 20 && y < 20 && input[x + 1][y] != -1) input[x + 1][y]++;
            if(x < 20 && y + 1 < 20 && input[x][y + 1] != -1) input[x][y + 1]++;
            if(x + 1 < 20 && y + 1 < 20 && input[x + 1][y + 1] != -1) input[x + 1][y + 1]++;
            if(x - 1 >= 0 && y + 1 < 20 && input[x - 1][y + 1] != -1) input[x - 1][y + 1]++;
            if(x + 1 < 20 && y - 1 >= 0 && input[x + 1][y - 1] != -1) input[x + 1][y - 1]++;
            if(x - 1 >= 0 && y - 1 >= 0 && input[x - 1][y - 1] != -1) input[x - 1][y - 1]++;   
        }
        
        for(int i = 0; i < 20; i++){
            for(int j = 0; j < 20; j++){
                System.out.print(input[i][j] + " ");
            } System.out.println();
        }
    
        
        
        
        
        
        
        
    }
}
