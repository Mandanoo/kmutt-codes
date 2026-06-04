public class midtermP1q6{
    public static void main(String []args){
        int currentpop= 312032486;
        int birth=(365*((24*60*60)/(7)));
        int death=(365*(86400/13));
        int newimmigrant =(365*(86400/45));
        int avgchange= birth - death + newimmigrant;
        
        int year1= currentpop + avgchange;
        int year2= avgchange+ year1;
        int year3= avgchange+ year2;
        int year4= avgchange+ year3;
        int year5= avgchange+ year4;

        System.out.println(year1);
        System.out.println(year2);
        System.out.println(year3);
        System.out.println(year4);
        System.out.println(year5);



    }
}