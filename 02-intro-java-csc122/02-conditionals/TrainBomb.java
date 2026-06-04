import java.util.Scanner;
  public class TrainBomb {
    public static void main (String [] args){
        Scanner sc= new Scanner(System.in);
        int cartnum= sc.nextInt();
        int bombnum= sc.nextInt();
        boolean isSafe = false;

        for(int i=1; i<= cartnum; i++){
            if ( i != bombnum - 1 && i != bombnum + 1 && i != bombnum ){
                isSafe = true;
                System.out.print(i + " ");
            } 
        }

        if(!isSafe){
            System.out.print("DIE");
        }

    }

    
}
