package practice.GymManagementOOP;
import java.util.*;

public class gymManagement {
    public static void main(String[] args) {
        Trainer trainer = new Trainer(1, "Alex", 30, "Male");
        trainer.addSpeciality("Strength Training");
        trainer.setSessionFee(500);

        Member member = new Member("Premium", 101, "Mina", 20, "Female");

        WorkoutPlan plan = new WorkoutPlan("Weight Loss", 8, 1200);
        plan.addEquipment("Dumbbell");
        plan.addEquipment("Yoga Mat");

        Session session = new Session(trainer, member, plan);

        System.out.println(trainer);
        System.out.println(member);
        System.out.println(plan);
        System.out.println("Final Charge: " + session.getFinalCharge());
        System.out.println("Member Unpaid Balance: " + member.getUnpaid());
    }
}

class Person {
    int id;
    String name;
    int age;
    String gender;

    public Person() {
        this.id = 0;
        this.name = "";
        this.age = 0;
        this.gender = "";
    }

    public Person(int id, String name, int age, String gender){
        this.id = id;
        this.name = name;
        this.age = age;
        this.gender = gender;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    @Override
    public String toString(){
        return "Person {id= "+ id + ", name= " + name + ", age= " + age + ", gender= " + gender;
    }


}

class Trainer extends Person {

    Vector<String> specializations;
    double sessionFee;

    public Trainer(int id, String name, int age, String gender){
       super(id, name, age, gender);
       specializations = new Vector<>();
    }

    public int addSpeciality(String newSpeciality){
        specializations.add(newSpeciality);
        return specializations.size();
    }

    public Vector<String> getSpecializations() {
        return specializations;
    }

    public void setSpecializations(Vector<String> specializations) {
        this.specializations = specializations;
    }

    public double getSessionFee() {
        return sessionFee;
    }

    public void setSessionFee(double sessionFee) {
        this.sessionFee = sessionFee;
    }

    @Override
    public String toString(){
        return super.toString() + " | Doctor specialities: " + specializations;
    }
}

class Member extends Person {
    String membershipType;
    double unpaid;

    public Member(String membershipType, int id, String name, int age, String gender){
        super(id, name, age, gender);
        this.membershipType = membershipType;

    }

    public String getMembershipType() {
        return membershipType;
    }

    public void setMembershipType(String membershipType) {
        this.membershipType = membershipType;
    }

    public double getUnpaid() {
        return unpaid;
    }

    public void setUnpaid(double unpaid) {
        this.unpaid = unpaid;
    }

    public void charged(double amount){
        unpaid += amount;
    }

    public void pay(double payment){
        unpaid -= payment; 
    }

    @Override
    public String toString(){
        return super.toString() + " | Membership Type: " + membershipType;
    }

}

class WorkoutPlan {
    String planName;
    int durationWeeks;
    double planFee;
    Vector<String> equipment;

    public WorkoutPlan (String planName, int durationWeeks, double planFee){
        this.planName = planName;
        this.durationWeeks = durationWeeks;
        this.planFee = planFee;
        equipment = new Vector<>();
    }

    public int addEquipment(String item){
        equipment.add(item);
        return equipment.size();
    }

    public double getPlanFee() {
        return planFee;
    }

    @Override
    public String toString(){
        return " | Plan Name: " + planName + "Duration: " + durationWeeks + "Fee: " + planFee + "Equipments: " + equipment;
    }

}

class Session {
    Trainer trainer;
    Member member;
    WorkoutPlan plan;
    double finalCharge;
    boolean chargedAlready;

    public Session(Trainer trainer, Member member, WorkoutPlan plan){
        this.trainer = trainer;
        this.member = member;
        this.plan = plan;
        this.finalCharge = computeTotalCharge();
        chargedAlready = false;
    }

    public double computeTotalCharge() {
        double total = trainer.sessionFee + plan.planFee;

        if(member.getMembershipType().equals("VIP")){
            total *= 0.60;
        } else if(member.getMembershipType().equals("Premium")){
            total *= 0.75; 
        } 

        if(member.getAge() <= 18 || member.getAge() >= 65){
            total *= 0.80;
        } 

        member.charged(total);
        return total;
    }

    public double getFinalCharge() {
        return finalCharge;
    }
}
