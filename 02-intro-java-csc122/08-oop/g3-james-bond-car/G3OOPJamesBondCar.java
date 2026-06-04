import java.util.*;

public class G3OOPJamesBondCar {
public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read the number of car/owner entries
        int n = sc.nextInt();

        // Print the header
        System.out.println("--- Car Owner List ---");

        // Loop n times to read data
        for (int i = 0; i < n; i++) {
            // Read Owner details
            int ownerId = sc.nextInt();
            String firstName = sc.next();
            String lastName = sc.next();
            String gender = sc.next();
           
            // Create Owner object
            Owner owner = new Owner(ownerId, firstName, lastName, gender);

            // Read Car details
            int carId = sc.nextInt();
            String brand = sc.next();
            String color = sc.next();
           
            // Create Car object and associate it with the owner
            Car car = new Car(carId, brand, color, owner);

            // Print the formatted output
            System.out.println("id: " + car.getId() +
                               " brand: " + car.getBrand() +
                               " color: " + car.getColor() +
                               " owner: " + car.getOwner().getFirstName() + " " + car.getOwner().getLastName());
        }
       
        sc.close();
    }
}
abstract class Person {
    private int id;
    private String firstName;
    private String lastName;
    private String gender;
    
    public Person(int id, String firstName, String lastName, String gender){
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.gender = gender;
    }
    
    public int getId(){
        return id;
    }
    
    public String getFirstName(){
        return firstName;
    }
    
    public String getLastName(){
        return lastName;
    }
    
    public String getGender(){
        return gender;
    }
    
    public void setId(int id){
        this.id = id;
    }
    
    public void setFirstName(String fn){
        this.firstName = firstName;
    }
    
    public void setLastName(String ln){
        this.lastName = lastName;
    }
    
    public void setGender(String gender){
        this.gender = gender;
    }
    
}

class Owner extends Person {
    public Owner(int id, String firstName, String lastName, String gender){
        super(id, firstName, lastName, gender);
    }
}

class Car {
    private int id;
    private String brand;
    private String color;
    private Owner owner;
    
    public Car(int id, String brand, String color, Owner owner){
        this.id = id;
        this.brand = brand;
        this.color = color;
        this.owner = owner;
    }
    
    public int getId(){
        return id;
    }
    
    public String getBrand(){
        return brand;
    }
    
    public String getColor(){
        return color;
    }
    
    public Owner getOwner(){
        return owner;
    }
    
    public void setOwner(Owner owner){
        this.owner = owner;
    }
    
    public void setId(int id){
        this.id = id;
    }
    
    public void setBrand(String brand){
        this.brand = brand;
    }
    
    public void setColor(String color){
        this.color = color;
    }
    
}