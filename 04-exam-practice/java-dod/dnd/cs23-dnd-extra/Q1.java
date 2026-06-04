import java.util.*;

class Q1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        
        int size = sc.nextInt();
        int [] arr = new int[size];
        for(int i = 0; i < size; i++){
            arr[i] = sc.nextInt();
        }
        
        int num = sc.nextInt();
        for(int i = 0; i < num; i++){
            int x = sc.nextInt();
            int y = sc.nextInt();
            
            int temp = arr[x];
            arr[x] = arr[y];
            arr[y] = temp;
        }
        
        for(int i = 0; i < size; i++){
            System.out.print(arr[i] + " ");
        }
    }
}