import java.util.Scanner;

public class LG3CombinedString {
    public static void main (String [] args){
        Scanner sc = new Scanner(System.in);
        String s1 = sc.next();
        String s2 = sc.next();
        int x = s1.length();
        int y = s2.length();
        
        String reversed = "";
        for (int i = y - 1; i >= 0; i--) {
            reversed += s2.charAt(i);
        }

        StringBuilder output = new StringBuilder();

        int maxLength = Math.max(x, y);

        for (int i = 0; i < maxLength; i++) {
            if (i < x) {
                output.append(s1.charAt(i));
            }
            if (i < y) {
                output.append(reversed.charAt(i));
            }
        }

        System.out.println(output.toString());
    }
}
