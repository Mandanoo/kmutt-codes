package HW;
import java.util.Scanner;

public class Fraction {
    private int numerator;
    private int denominator;

    public Fraction() {
        numerator = 0;
        denominator = 1;
    }
    
    public Fraction(int numerator, int denominator) {
        if (denominator == 0) {
            System.out.println("Denominator cannot be zero, try again!");
            this.numerator = 0;
            this.denominator = 1;
        } else {
            this.numerator = numerator;
            this.denominator = denominator;
            reduce();
        }
    }

    public Fraction add(Fraction other) {
        int num = (this.numerator * other.denominator)
                + (other.numerator * this.denominator);
        int den = this.denominator * other.denominator;
        return new Fraction(num, den);
    }

    public Fraction subtract(Fraction other) {
        int num = (this.numerator * other.denominator)
                - (other.numerator * this.denominator);
        int den = this.denominator * other.denominator;
        return new Fraction(num, den);
    }

    public Fraction multiply(Fraction other) {
        int num = this.numerator * other.numerator;
        int den = this.denominator * other.denominator;
        return new Fraction(num, den);
    }

    public Fraction divide(Fraction other) {
        if (other.numerator == 0) {
            System.out.println("Cannot divide by zero");
            return null;
        }

        int num = this.numerator * other.denominator;
        int den = this.denominator * other.numerator;
        return new Fraction(num, den);
    }

    private void reduce() {
        int gcd = gcd(Math.abs(numerator), Math.abs(denominator));
        numerator /= gcd;
        denominator /= gcd;

        if (denominator < 0) {
            numerator *= -1;
            denominator *= -1;
        }
    }

    private int gcd(int a, int b) {
        while (b != 0) {
            int temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }

    public String toString() {
        return numerator + "/" + denominator;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Numerator of 1st fraction: ");
        int n1 = sc.nextInt();
        System.out.print("Denominator of 1st fraction: ");
        int d1 = sc.nextInt();

        Fraction f1 = new Fraction(n1, d1);

        System.out.print("Numerator of 2nd fraction: ");
        int n2 = sc.nextInt();
        System.out.print("Denominator of 2nd fraction: ");
        int d2 = sc.nextInt();

        Fraction f2 = new Fraction(n2, d2);

        // Results
        System.out.println("\n1st Fraction: " + f1);
        System.out.println("2nd Fraction: " + f2);

        System.out.println("\nAdd: " + f1.add(f2));
        System.out.println("Subtract: " + f1.subtract(f2));
        System.out.println("Multiply: " + f1.multiply(f2));

        Fraction div = f1.divide(f2);
        if (div != null) {
            System.out.println("Divide: " + div);
        }
        sc.close();
    }
}
