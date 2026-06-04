import java.util.*;

class Q1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();
        int[] arr = new int[9];
        for(int i = 0; i < 9; i++){
            arr[i] = input.charAt(i) - '0';
        }
    
        int sum = 0;
            if(arr[4] % 2 == 0){
              for(int j = 0; j < 9; j += 2){
                sum += arr[j];
              }
            } else {
                for(int j = 1; j < 9; j +=2){
                sum += arr[j];
              }
            }
            
        System.out.print(sum);

        sc.close();
    }
}