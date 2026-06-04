import java.util.*;

class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int size = sc.nextInt();
        int [][] arr = new int [size][size];
        
        
        for(int i = 0; i < size; i++){
            for(int j = 0; j < size; j++){
                arr[i][j] = sc.nextInt();
            }
        }
        
        int upperTriangle = 0;
        int lowerTriangle = 0;
        
        for(int i = 0; i < size; i++){
            for(int j = 0; j < size; j++){
                if(j >= i){
                    upperTriangle += arr[i][j];
                }
                
                if(j <= i){
                    lowerTriangle += arr[i][j];
                }
            }
        }
        
        
        System.out.println(upperTriangle);
        System.out.println(lowerTriangle);
        
        
        
    }
}