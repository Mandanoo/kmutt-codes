// Online Java Compiler
// Use this editor to write, compile and run your Java code online
import java.util.*;

class Q3 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        
        int words = sc.nextInt();
        sc.nextLine();
        // String[] arr = new String[words];
        ArrayList<String> str = new ArrayList<>();
        
        for(int i = 0; i < words; i++){
            String word = sc.next().toLowerCase();
            
            if(word.length() > 2){
                char[] c = word.toCharArray();
                char temp = c[0];
                c[0] = c[word.length()-1];
                c[word.length()-1] = temp;
                
                word = new String(c);
            }
            str.add(word);
        }
        
        Collections.reverse(str);
      
        
         for(String s: str){
             System.out.print(s + " ");
         }
        
        // System.out.print(str.toString());
        sc.close();
    }
}
