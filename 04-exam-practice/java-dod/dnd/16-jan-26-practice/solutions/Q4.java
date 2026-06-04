import java.util.*;

public class Q4 {
    public static void main (String [] args) {
        Scanner sc = new Scanner(System.in);
        int size = sc.nextInt();
        String []text = new String[size];
        
        
        for(int i = 0; i < size; i++){
            text[i] = sc.next().toLowerCase();
            StringBuilder sb = new StringBuilder(text[i]); 
            //sb.append(text[i]);
            sb.reverse();
    
            //text[i].charAt(0) = text[i].charAt(0).toUpperCase();
            String result = sb.toString();
            result = Character.toUpperCase(result.charAt(0)) + result.substring(1);
            System.out.print(result + " "); 
        }
        
        
    }
}