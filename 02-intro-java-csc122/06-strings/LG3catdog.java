import java.util.Scanner;

public class LG3catdog {
    public static void main (String [] args){
        Scanner sc = new Scanner(System.in);
        String input = sc.next();

        boolean isSame;
        int catcount = 0;
        int dogcount = 0;

        if(input.contains("cat")){
            catcount++;
        } else {
            catcount = 0;
        }
        
        if (input.contains("dog")){
            dogcount++;
        } else {
            dogcount = 0;
        }

        if(catcount == dogcount){
            isSame = true;
        } else {
            isSame = false;
        }
    

        System.out.print((isSame) ? "true" : "false");
    }
}
