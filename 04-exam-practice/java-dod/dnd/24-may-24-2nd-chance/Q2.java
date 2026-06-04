import java.util.*;

public class Q2 {
    public static void main (String [] args) {
        Scanner sc = new Scanner(System.in);
        int words = sc.nextInt();
        //String [] input = new String[words];
        for(int i = 0; i < words; i++) {
            String input = sc.next();
            StringBuilder sb = new StringBuilder(input);
            sb.reverse();
            String reversed = sb.toString();
            
            if (i % 2 == 0) {
                reversed = reversed.toUpperCase();
            } else {
                reversed = reversed.toLowerCase();
            }

            System.out.print(reversed + " ");
        }
        
    }
}