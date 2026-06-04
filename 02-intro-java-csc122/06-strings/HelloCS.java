import java.util.Scanner; 

public class HelloCS {
    public static void main(String [] args){
        Scanner sc= new Scanner(System.in);
        int n = sc.nextInt();
        String [] input = new String [n];
        // read words
        for (int i= 0; i < n; i++){
            input[i] = sc.next();
        }
        
        for (int i = 0; i < n; i++){
            if (i % 2 == 1 ){
                input[i] = new StringBuilder(input[i]).reverse().toString(); //reverse every second word
            }
        }
        
        for (int i = 0; i < n; i++){
        System.out.print(input[i]);
          if(i < n - 1){
            System.out.print(" ");
          }
        }
        
    }
}
