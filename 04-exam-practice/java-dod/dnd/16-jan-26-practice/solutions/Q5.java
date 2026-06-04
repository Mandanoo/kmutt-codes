import java.util.*;

public class Q5 {
    public static void main (String [] args){
        Scanner sc = new Scanner(System.in);
        int size = sc.nextInt();
        double [] arr = new double[size];
        
        for(int i = 0; i < size; i++){
            arr[i] = sc.nextDouble();
        }
        
        Arrays.sort(arr);
        
        int mid;
        
        if(size % 2 == 0){
            double temp = arr[0];
            arr[0] = arr[(size / 2) - 1];
            arr[(size / 2) - 1] = temp;
            
            double temp2 = arr[size - 1];
            arr[size - 1] = arr [(size / 2)];
            arr[(size / 2)] = temp2;
            
            } else {
            mid = (size / 2);
            
            double temp = arr[0];
            arr[0] = arr[mid - 1];
            arr[mid - 1] = temp;
            
            double temp2 = arr[size - 1];
            arr[size - 1] = arr[mid + 1];
            arr[mid + 1] = temp2;
        }
        
        for(int i = 0; i < size; i++){
            System.out.print(arr[i] + " ");
        }
    }
}