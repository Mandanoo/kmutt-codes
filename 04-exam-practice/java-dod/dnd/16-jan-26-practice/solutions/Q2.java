
import java.util.*;

public class Q2 {
    public static void main (String [] args) {
        Scanner sc = new Scanner(System.in);
        int input = sc.nextInt();
        int sum = 0;
        
        for(int i = 0; i < 5; i++){
            input++;
            String s = String.valueOf(input);
            int length = s.length();
            int mid = length / 2;
            int first = Character.getNumericValue(s.charAt(0));
            int last = Character.getNumericValue(s.charAt(length - 1));
            int middle = Character.getNumericValue(s.charAt(mid));
            
            if( last == 3 || first == 2 || first == 5 || length % 2 == 1 && middle == 4) {
                sum -= input;
            } else {
                sum += input;
            }
            
        }
        
        System.out.print(sum);
    }
}