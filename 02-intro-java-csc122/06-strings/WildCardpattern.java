import java.util.Scanner;
public class WildCardpattern {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
 
        String s = sc.nextLine();
        String p = sc.nextLine();
 
        int sLen = s.length(); // Length of String
        int pLen = p.length(); // Length of Pattern
 
        int sPointer = 0, pPointer = 0; // Current index called pointer
        int starIndex = -1, sTempIndex = -1; // index "*" and temporary index of String
 
        while (sPointer < sLen) { // String pointer continues until length of String is reached
            // Matching by "?"
            // If characters are the same or pattern be "?"
            // Let pointers go to the next index
            if (pPointer < pLen && (p.charAt(pPointer) == '?' || p.charAt(pPointer) == s.charAt(sPointer))) {
                sPointer++;
                pPointer++;
            }
            // Matching by "*"
            // If character is pattern be "*"
            else if (pPointer < pLen && p.charAt(pPointer) == '*') {
                starIndex = pPointer; // Store index "*"
                sTempIndex = sPointer; // Store index String
                pPointer++; // Next character pattern
            }
            // Return to index "*" when pairing not success
            else if (starIndex != -1) {
                pPointer = starIndex + 1; // Return to back position "*"
                sTempIndex++; // Try matching "*" with the next letter.
                sPointer = sTempIndex;
            }
            else {
                System.out.println(false);
                return;
            }
        }
 
        boolean result = pPointer == pLen;
        System.out.println(result);
    }


}
