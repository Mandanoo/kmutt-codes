import java.util.*;

class Q2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int input = sc.nextInt();
        int sum = 0;
        int [] arr = new int[20];
        
        if(input % 2 == 0){
            for(int i = 0; i < 20; i += 2){
                arr[i] = input + i;
                sum += arr[i];
            }
        } else {
            for(int i = 0; i < 20; i += 2){
                arr[i] = input + i;
                sum += arr[i];
            }
        }
        
        
        System.out.print(sum);
    }
}