import java.util.Scanner;

public class SumOfAlphabet {
    public static void main (String [] args){
        Scanner sc= new Scanner(System.in);
        String input= sc.nextLine().toLowerCase().replace(" ", "");
        
        int output= 0;

        if (input.length() > 1 && input.length() < 10000){

        for (int i=0; i< input.length(); i++){
            char c = input.charAt(i);
            if (c >= 'a' && c<= 'z'){
                int number = c - 'a' + 1;
                output += (number-i);
            }
            else {
                break;
            }
        }
        System.out.print(output);
    }

    }
}
