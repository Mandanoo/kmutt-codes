import java.util.Scanner;

public class Raining1 {

  public static void main(String[] args){
  	Scanner sc = new Scanner(System.in);
    int buckets = sc.nextInt();
    int days = sc.nextInt();
    int [] arr = new int[buckets];
    
    int x = 0;
    int y = 0;
    
    for(int i = 0; i < days; i++){
      x = sc.nextInt();
      y = sc.nextInt();

    for(int bucket = x - 1; bucket < y; bucket++){
        arr[bucket]++;
    }
    
    }
    
    for(int j = 0; j < buckets; j++){
    System.out.print(arr[j] + " ");
    }
    
    }
}

