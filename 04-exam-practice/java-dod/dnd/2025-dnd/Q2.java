import java.util.*;

class Q2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        
        String s = sc.nextLine().toUpperCase();
        char[] arr = s.toCharArray();

        
        int num = sc.nextInt();


        for (int i = 0; i < num; i++) {
            char target = sc.next().charAt(0);
            char change = sc.next().charAt(0);

            for (int j = 0; j < arr.length; j++) {
                if (arr[j] == target) {
                    arr[j] = change;
                }
            }
        }

        for (int i = arr.length - 1; i >= 0; i--) {
            System.out.print(arr[i]);
        }
    }
}

