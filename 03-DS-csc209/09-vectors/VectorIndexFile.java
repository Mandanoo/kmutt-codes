package HW;
import java.io.*;
import java.util.Vector;

class Index {
    String key;
    long position;

    Index(String key, long position) {
        this.key = key;
        this.position = position;
    }
}


public class VectorIndexFile {

    static final int RECORD_SIZE = 10;

    public static void main(String[] args) throws Exception {

        // Vector acting as Index-Vector
        Vector<Index> indexVector = new Vector<>();

        // Create Random Access File
        RandomAccessFile file = new RandomAccessFile("names.dat", "rw");

        // Sample data (same idea as slide)
        String[] names = {"Tom", "Jack", "John", "Jim", "Tony", "Sack"};

        // Write data to file and build index vector
        for (int i = 0; i < names.length; i++) {
            long position = i * RECORD_SIZE;

            file.seek(position);
            file.writeBytes(fixLength(names[i]));

            indexVector.add(new Index(names[i], position));
        }

        // ---- Display Index Vector ----
        System.out.println("Index Vector:");
        for (Index idx : indexVector) {
            System.out.println(idx.key + " -> " + idx.position);
        }

        // ---- Search Example ----
        search("John", indexVector, file);

        file.close();
    }

    // Make every record fixed length (10 bytes)
    static String fixLength(String s) {
        StringBuilder sb = new StringBuilder(s);
        while (sb.length() < RECORD_SIZE) {
            sb.append(" ");
        }
        return sb.substring(0, RECORD_SIZE);
    }

    // Search using index vector
    static void search(String key, Vector<Index> indexVector, RandomAccessFile file) throws Exception {
        for (Index idx : indexVector) {
            if (idx.key.equals(key)) {
                file.seek(idx.position);
                String record = file.readLine();
                System.out.println("\nRecord Found: " + record.trim());
                return;
            }
        }
        System.out.println("Record not found");
    }
}
