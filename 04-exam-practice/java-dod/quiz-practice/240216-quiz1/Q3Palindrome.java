import java.util.*;

class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int size = sc.nextInt();
        int count = 0;
        
        for(int i = 0; i < size; i++){
           String input = sc.next();
           int first = 0;
           int last = input.length() - 1;
           boolean isPal = true;
           
           while (first < last){
               if(input.charAt(first) != input.charAt(last)) {
                isPal = false;
                   break;
               } 
               first++;
               last--;
           }
           
           if(isPal) count++;
        }
        
        System.out.print(count);
        
    }
}
