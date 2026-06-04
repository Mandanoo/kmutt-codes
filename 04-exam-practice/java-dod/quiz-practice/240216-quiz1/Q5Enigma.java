// Online Java Compiler
// Use this editor to write, compile and run your Java code online
import java.util.*;

class Q5Enigma {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        
        char [] input = sc.nextLine().toUpperCase().toCharArray();
        char [] r1 = sc.nextLine().toCharArray();
        char [] r2 = sc.nextLine().toCharArray();
        char [] r3 = sc.nextLine().toCharArray();
        
        int p1 = 0, p2 = 0, p3 = 0;
        
        for(int i = 0; i < input.length; i++){
            char c = input[i];
            
            if(c >= 'A' && c <= 'Z'){
                int index = c - 'A';
                
                c = r1[(index + p1) % 26];
                c = r2[(c - 'A' + p2) % 26];
                c = r3[(c - 'A' + p3) % 26];
                
                input[i] = c;
                p1++;
                
                if(p1 == 26){
                    p1 = 0;
                    p2++;
                    if(p2 == 26){
                        p2 = 0;
                        p3 = (p3 + 1) % 26 ;
                    }
                }
            }
        }
        
        System.out.print(new String(input));
        sc.close();
        
    }
}