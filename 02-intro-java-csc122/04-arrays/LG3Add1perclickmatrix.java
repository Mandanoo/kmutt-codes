import java.util.Scanner;

public class LG3Add1perclickmatrix {
   public static void main (String [] args){
    Scanner sc = new Scanner(System.in);
    int row = sc.nextInt();
    int col = sc.nextInt();
    int [][] input = new int[row][col];
    int clicks = sc.nextInt();

    for(int i = 0; i < clicks; i++){
        int x = sc.nextInt();
        int y = sc.nextInt();
        
        if(input[x][y] == 0){
          input[x][y] = 1;
        } else {
            input[x][y]++;
        }
        if(x + 1 < row && y < col)input[x + 1][y]++;
        if(x < row && y + 1 < col)input[x][y + 1]++;
        if(x - 1 >= 0 && y < col)input[x - 1][y]++;
        if(x < row && y - 1 >= 0)input[x][y - 1]++;
    }

    for(int i = 0; i < row; i++){
        for(int j = 0; j < col; j++){
            System.out.print(input[i][j] + " ");
        } System.out.println();
    }


   } 
}
