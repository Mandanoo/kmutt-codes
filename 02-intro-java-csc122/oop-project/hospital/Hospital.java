import java.util.*;

public class Hospital {

    // ===================== MAIN =====================
    public static void main(String[] args) {

        Doctor d1 = new Doctor(101, "Tony", 30, "Male");
        d1.addSpecialty("Cardiology");
        d1.addSpecialty("Heart Attack");
        d1.charge = 10000;

        System.out.println(d1);

        Surgery s1 = new Surgery("Stomach", 300, 200);
        s1.addTool("Knife");
        s1.addTool("Hammer");

        Patient p1 = new Patient("A", 1001, "Jimmy", 20, "Male");

        Operation op1 = new Operation(d1, p1, s1);
        
        

        System.out.println("Unpaid after charge: " + p1.getUnpaid());

        Operation op2 = new Operation(d1, p1, s1);
        
        

        System.out.println("Unpaid after charge: " + p1.getUnpaid());

        p1.pay(10000);
        Operation op3 = new Operation(d1, p1, s1);
        System.out.println("Unpaid after charge: " + p1.getUnpaid());
        System.out.println("Unpaid after payment: " + p1.getUnpaid());
    }

    // ===================== PERSON =====================
    public static class Person {
        private int id;
        private String name;
        private int age;
        private String gender;

        public Person() {
            this.id = 0;
        }

        public Person(int id, String name, int age, String gender) {
            this.id = id;
            this.name = name;
            this.age = age;
            this.gender = gender;
        }

        public int getId() { return id; }
        public String getName() { return name; }
        public int getAge() { return age; }
        public String getGender() { return gender; }

        @Override
        public String toString() {
            return "Person{id=" + id + ", name=" + name + ", age=" + age + ", gender=" + gender + "}";
        }
    }

    // ===================== DOCTOR =====================
    public static class Doctor extends Person {
        Vector<String> specialty;
        double charge;

        public Doctor(int id, String name, int age, String gender) {
            super(id, name, age, gender);
            specialty = new Vector<>();
        }

        public int addSpecialty(String newSpecialty) {
            specialty.add(newSpecialty);
            return specialty.size();
        }

        @Override
        public String toString() {
            return super.toString() + " | Doctor specialties: " + specialty;
        }
    }

    // ===================== PATIENT =====================
    public static class Patient extends Person {
        String bloodType;
        double unpaid;

        public Patient(String bloodType, int id, String name, int age, String gender) {
            super(id, name, age, gender);
            this.bloodType = bloodType;
            this.unpaid = 0;
        }

        public double getUnpaid() {
            return unpaid;
        }

        public void charged(double expense) {
            unpaid += expense;
        }

        public void pay(double payment) {
            unpaid -= payment;
            if (unpaid < 0) {
                unpaid = 0;
            }
        }

        @Override
        public String toString() {
            return super.toString() + " | Blood Type: " + bloodType + ", Unpaid: " + unpaid;
        }
    }

    // ===================== SURGERY =====================
    public static class Surgery {
        String bodyPart;
        double bloodNeeded;
        double charge;
        Vector<String> tools;

        public Surgery(String bodyPart, double bloodNeeded, double charge) {
            this.bodyPart = bodyPart;
            this.bloodNeeded = bloodNeeded;
            this.charge = charge;
            tools = new Vector<>(); 
        }

        public int addTool(String newTool) {
            tools.add(newTool);
            return tools.size();
        }
    }

    // ===================== OPERATION =====================
    public static class Operation {
        Doctor doctor;
        Patient patient;
        Surgery surgery;

        public Operation(Doctor doctor, Patient patient, Surgery surgery) {
            this.doctor = doctor;
            this.patient = patient;
            this.surgery = surgery;
            computeTotalCharge();
        }

        public double computeTotalCharge() {
            double totalCharge = doctor.charge + surgery.charge;

            if (patient.getAge() <= 10) {
                totalCharge *= 0.5;
            } else if (patient.getAge() <= 20 || patient.getAge() >= 60) {
                totalCharge *= 0.75;
            }

            patient.charged(totalCharge);
            return totalCharge;
        }
    }
}
