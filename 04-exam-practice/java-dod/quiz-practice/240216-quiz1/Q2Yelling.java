import java.util.*;

class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] s = sc.nextLine().toCharArray();

        StringBuilder out = new StringBuilder();

        for (int i = 0; i < s.length; i++) {
            out.append(s[i]);

            // skip repeated ! or ?
            if (s[i] == '!' || s[i] == '?') {
                while (i + 1 < s.length && s[i + 1] == s[i]) {
                    i++;
                }
            }
        }

        System.out.println(out.toString());
    }
}

