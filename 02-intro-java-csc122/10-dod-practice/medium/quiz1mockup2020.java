import java.util.Scanner;

public class quiz1mockup2020 {
  public static void main (String [] args){
    Scanner sc= new Scanner(System.in);
    String player1 = sc.nextLine();
    int s1p1 = sc.nextInt();
    int s2p1 = sc.nextInt();
    int s3p1 = sc.nextInt();
    sc.nextLine();
    String player2 = sc.nextLine();
    int s1p2 = sc.nextInt();
    int s2p2 = sc.nextInt();
    int s3p2 = sc.nextInt();
    
    int total1 = s1p1 + s2p1 + s3p1;
    int total2 = s1p2 + s2p2 + s3p2;

    if(total1 > total2){
      System.out.println(player1);
    } else if(total2 > total1){
      System.out.println(player2);
    } else {
      System.out.println("Tie");
    }

  }    
}
