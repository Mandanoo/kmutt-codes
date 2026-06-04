import java.util.*;

public class G3OOPVehicle {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String ownerName = sc.nextLine();
        Owner owner = new Owner(ownerName);

        while (sc.hasNextLine()) {
            String line = sc.nextLine();
            if (line.isEmpty() || line.equals("END")) break;

            String[] parts = line.split(" ");
            if (parts.length < 3) continue;

            String brand = parts[0];

            if (parts.length == 5) {
                try {
                    int id = Integer.parseInt(parts[1]);
                    String model = parts[2];
                    String color = parts[3];
                    int consumptionRate = Integer.parseInt(parts[4]);
                    owner.addVehicle(new Car(brand, id, model, color, consumptionRate));
                } catch (NumberFormatException e) {}
            } else if (parts.length == 3) {
                String model = parts[1];
                String color = parts[2];
                owner.addVehicle(new Bicycle(brand, model, color));
            }
        }

        List<Vehicle> vehicles = owner.getVehicles();
        if (vehicles.size() >= 3) {
            owner.move(vehicles.get(0), 60, 600);
            owner.move(vehicles.get(2), 130, 650);
        }

        System.out.println("----------" + owner.getName() + "----------");
        System.out.println("-----1-----");
        if (vehicles.size() > 0) {
            vehicles.get(0).printInfo();
        }

        System.out.println("-----2-----");
        if (vehicles.size() > 2) {
            vehicles.get(2).printInfo();
        }

        sc.close();
    }
}


class Owner {
    private String name;
    private ArrayList<Vehicle> vehicles;
    
    public Owner(String name){
      this.name = name;  
      vehicles = new ArrayList<>();
    }
    
    public String getName(){
        return name;
    }
    
    public void setName(){
        this.name = name;
    }
    
    public ArrayList<Vehicle> getVehicles (){
        return vehicles;
    }
    
    public void addVehicle (Vehicle vehicle){
      vehicles.add(vehicle);
    }
    
    public void move (Vehicle vehicle, int speed, int distance){
      vehicle.move(speed, distance);
    }
    
}

abstract class Vehicle {
    protected String brand;
    protected String type;
    protected String model;
    protected String color;
    protected int accumulative_distance;
    
    public Vehicle(String brand, String model, String color){
        this.brand = brand;
        this.model = model;
        this.color = color;
        this.accumulative_distance = 0;
    }
    
    public String getBrand(){
        return brand;
    }
    public String getType(){
        return type;
    }
    public String getModel(){
        return model;
    }
    public String getColor(){
        return color;
    }
    
    public void setColor(String color){
        this.color = color;
    }
    
    public int getAccumulative_distance(){
        return accumulative_distance;
    }
    
    public void setAccumulative_distance(int accumulative_distance){
        this.accumulative_distance = accumulative_distance;
    }
    
    public void printInfo(){
        System.out.println("Brand: " + getBrand());
        System.out.println("Type: " + getType());
        System.out.println("Model: " + getModel());
        System.out.println("Color: " + getColor());
        System.out.println("Accumulate distance: " + getAccumulative_distance());
    }
    
    public abstract void move(int speed, int distance);
    
}

class Car extends Vehicle {
    private int id;
    private int consumption_rate;
    private int power_consumption;
    
    public Car (String brand, int id, String model, String color, int consumption_rate){
        super(brand,model,color);
        this.type = "Car";
        this.id = id;
        this.consumption_rate = consumption_rate; 
        this.power_consumption = 0;
    }
    
    public int getId(){
        return id;
    }
    
    public int getConsumption_rate(){
        return consumption_rate;
    }
    
    public int getPower_consumption(){
        return power_consumption;
    }
    
    public void setConsumption_rate(int consumption_rate){
        this.consumption_rate = consumption_rate;
    }
    
    public void setPower_consumption(int power_consumption){
        this.power_consumption = power_consumption;
    }
    
    public void move(int speed, int distance){
        if(speed > 0){
          this.accumulative_distance += distance;
          if (this.consumption_rate > 0){
              this.power_consumption += ((distance - 1) / this.consumption_rate);
          }
        }
    }
    
    public void printInfo(){
        super.printInfo();
        System.out.println("Total power consumption: " +  this.power_consumption);
    }
    
}

class Bicycle extends Vehicle {
    public Bicycle(String brand, String model, String color){
        super(brand, model, color);
        this.type = "Bicycle";
    }
    
    public void move(int speed, int distance){
        if(speed > 0){
            this.accumulative_distance += distance;
        }
    }
    
    public void printInfo(){
        super.printInfo();
    }
}
