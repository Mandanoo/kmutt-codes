package HW;
import java.io.RandomAccessFile;
import java.util.Vector;

//Index class (VECTOR)
class CityIndex {
    String city;
    long location;

    CityIndex(String city, long location) {
        this.city = city;
        this.location = location;
    }
}

public class VectorCity {

    // Total record size from slide
    static final int RECORD_SIZE = 385;

    public static void main(String[] args) throws Exception {

        // Vector acting as index
        Vector<CityIndex> indexVector = new Vector<>();

        // Random Access File
        RandomAccessFile file = new RandomAccessFile("city.dat", "rw");

        // Bangmod
        file.seek(0);
        writeCity(file,
                "Bangmod",
                13.65,
                100.50,
                "Thailand",
                "TH",
                "THA",
                "Thungkru",
                "minor",
                7562145);
        indexVector.add(new CityIndex("Bangmod", 0));

        // Thungkru
        file.seek(RECORD_SIZE);
        writeCity(file,
                "Thungkru",
                13.61,
                100.49,
                "Thailand",
                "TH",
                "THA",
                "Bangkok",
                "minor",
                500000);
        indexVector.add(new CityIndex("Thungkru", RECORD_SIZE));

        //Bangkok
        file.seek(RECORD_SIZE * 2);
        writeCity(file,
                "Bangkok",
                13.75,
                100.50,
                "Thailand",
                "TH",
                "THA",
                "Bangkok",
                "major",
                10539000);
        indexVector.add(new CityIndex("Bangkok", RECORD_SIZE * 2));

        System.out.println("Vector (City -> Location)");
        for (CityIndex ci : indexVector) {
            System.out.println(ci.city + " -> " + ci.location);
        }

       //use vector to access record
        readCity("Bangkok", indexVector, file);

        file.close();
    }

    static void writeCity(RandomAccessFile file,
                          String city,
                          double lat,
                          double lon,
                          String country,
                          String iso2,
                          String iso3,
                          String adminCity,
                          String type,
                          int population) throws Exception {

        writeFixedString(file, city, 150);      // City
        file.writeDouble(lat);                  // Lat (8)
        file.writeDouble(lon);                  // Long (8)
        writeFixedString(file, country, 50);    // Country
        writeFixedString(file, iso2, 2);        // ISO2
        writeFixedString(file, iso3, 3);        // ISO3
        writeFixedString(file, adminCity, 150); // Admin city
        writeFixedString(file, type, 10);       // Type
        file.writeInt(population);              // Population (4)
    }

    //ready cityy
    static void readCity(String city,
                         Vector<CityIndex> indexVector,
                         RandomAccessFile file) throws Exception {

        for (CityIndex ci : indexVector) {
            if (ci.city.equals(city)) {

                file.seek(ci.location);

                System.out.println("\nCity Record Found:");
                System.out.println("City       : " + readFixedString(file, 150));
                System.out.println("Latitude   : " + file.readDouble());
                System.out.println("Longitude  : " + file.readDouble());
                System.out.println("Country    : " + readFixedString(file, 50));
                System.out.println("ISO2       : " + readFixedString(file, 2));
                System.out.println("ISO3       : " + readFixedString(file, 3));
                System.out.println("Admin City : " + readFixedString(file, 150));
                System.out.println("Type       : " + readFixedString(file, 10));
                System.out.println("Population : " + file.readInt());

                return;
            }
        }
        System.out.println("City not found");
    }

    //fixed-size
    static void writeFixedString(RandomAccessFile file,
                                 String s,
                                 int size) throws Exception {

        StringBuilder sb = new StringBuilder(s);
        while (sb.length() < size) {
            sb.append(" ");
        }
        file.writeBytes(sb.substring(0, size));
    }

    static String readFixedString(RandomAccessFile file,
                                  int size) throws Exception {

        byte[] bytes = new byte[size];
        file.read(bytes);
        return new String(bytes).trim();
    }
}
