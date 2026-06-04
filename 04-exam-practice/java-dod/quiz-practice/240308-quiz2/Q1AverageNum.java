import java.util.*;

class Q1AverageNum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int size = sc.nextInt();
        int [] arr = new int [size];
        int average = 0;
        int sum = 0;
        
        for(int i = 0; i < size; i++){
            arr[i] = sc.nextInt();
            
        }
        
        Arrays.sort(arr);
        
        for(int i = 1; i < size - 1; i++){
            sum += arr[i];
            average = sum / (size - 2);
        }
    
        
        System.out.print(average);
    }
}