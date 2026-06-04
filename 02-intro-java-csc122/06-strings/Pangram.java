import java.util.*;

public class Pangram {
    public static void main (String [] args){
    
    Scanner sc= new Scanner(System.in);
    String str = sc.nextLine().toLowerCase().replaceAll("[^a-z]", "");
    boolean[] seen = new boolean[26];
    
    for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
            if (ch >= 'a' && ch <= 'z') {
                seen[ch - 'a'] = true;
            }
        }

 
    boolean isPangram = true;
        for (boolean b : seen) {
          if (!b) {
          isPangram = false;
          break;
          }
        }
    
    System.out.println(isPangram ? "Pangram" : "Not a Pangram");

        
  }
}
