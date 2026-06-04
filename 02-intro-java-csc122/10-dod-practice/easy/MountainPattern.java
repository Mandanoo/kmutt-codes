public class MountainPattern {
    public static void main(String [] args){
        java.util.Scanner sc = new java.util.Scanner(System.in);
        int n = sc.nextInt();

        for(int i = 1; i <= n; i++){
            for(int space = i; space < n; space++){
                System.out.print(" ");
            }
            for(int star = 1; star <= (2 * i) - 1; star++){
                System.out.print("*");
            }
            System.out.println();
        }
    }
}
