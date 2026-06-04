package OnlineShopping;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.*;

public class OnlineShop {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        OnlineShop app = new OnlineShop(); // needed because Product is a non-static inner class

//        Product p1 = app.new Product(101, "Computer", "HP, London, England", 3000.00, 10);
//        p1.addProduct();
//
//        Product p2 = app.new Product(102, "Microphone", "Audio Technica", 100, 20);
//        p2.addProduct();
//
//        Product p3 = app.new Product(103, "Water", "KMUTT Water", 2, 2000);
//        p3.addProduct();
//
//        Product p4 = app.new Product(104, "Pen", "Parker", 30, 100);
//        p4.addProduct();
        Product p5 = app.new Product();
//        System.out.println(p5.readProduct());
//        System.out.println(p5.readProduct(10));
        System.out.println(p5.searchByRangeOfPrice(1, 200));

        scanner.close();
    }

    public class Product {
        private int id;
        private String name;
        private String supplier;
        private double price;
        private int stock;
        // name of product 20 characters
        // supplier 100 characters
        // 4 + 20 + 100 + 8 + 4 = 136 bytes

        public Product(int id, String name, String supplier, double price, int stock) {
            this.id = id;
            this.name = name;
            this.supplier = supplier;
            this.price = price;
            this.stock = stock;
        }

        public Product() {

        }

        public void addProduct() {
            try (RandomAccessFile filePointer = new RandomAccessFile("product.data", "rw")) {
                filePointer.seek(filePointer.length());
                filePointer.writeInt(id);

                byte[] productName = new byte[20];
                productName = (name + " ".repeat(20)).getBytes();
                filePointer.write(productName, 0, 20);

                byte[] productSupplier = new byte[100];
                productSupplier = (supplier + " ".repeat(100)).getBytes();
                filePointer.write(productSupplier, 0, 100);

                filePointer.writeDouble(price);
                filePointer.writeInt(stock);

                filePointer.close();
            } catch (FileNotFoundException ex) {
                System.getLogger(Product.class.getName())
                        .log(System.Logger.Level.ERROR, (String) null, ex);
            } catch (IOException ex) {
                System.getLogger(Product.class.getName())
                        .log(System.Logger.Level.ERROR, (String) null, ex);
            }
        }

        public String readProduct() {
            try {
                RandomAccessFile fpt = new RandomAccessFile("product.data", "r");
                int productID = fpt.readInt();
                byte[] productName = new byte[20];
                fpt.read(productName, 0, 20);
                byte[] productSupplier = new byte[100];
                fpt.read(productSupplier, 0, 100);
                double productPrice = fpt.readDouble();
                int productStock = fpt.readInt();

                return productID+ ", " + new String(productName) + ", " +
                        new String(productSupplier) + ", " +
                        productPrice + ", " + productStock;
            } catch (FileNotFoundException ex) {
                System.getLogger(Product.class.getName()).log(System.Logger.Level.ERROR, (String) null, ex);
            } catch (IOException e) {
                throw new RuntimeException(e);
            }
            return "";
        }

        public String readProduct(int recordNumber) {
            try {
                RandomAccessFile fpt = new RandomAccessFile("product.data", "r");
                fpt.seek(136 * (recordNumber - 1));
                int productID = fpt.readInt();
                byte[] productName = new byte[20];
                fpt.read(productName, 0, 20);
                byte[] productSupplier = new byte[100];
                fpt.read(productSupplier, 0, 100);
                double productPrice = fpt.readDouble();
                int productStock = fpt.readInt();

                return productID + ", " + new String(productName) + ", " +
                        new String(productSupplier) + ", " +
                        productPrice + ", " + productStock;
            } catch (FileNotFoundException ex) {
                System.getLogger(Product.class.getName()).log(System.Logger.Level.ERROR, (String) null, ex);
            } catch (IOException e) {
                throw new RuntimeException(e);
            }
            return "";
        }

        public String searchByRangeOfPrice(double min, double max) {
            StringBuilder result = new StringBuilder();
            try (RandomAccessFile fpt = new RandomAccessFile("product.data", "r")) {
                long totalRecords = fpt.length() / 136;

                for (int i = 0; i < totalRecords; i++) {
                    fpt.seek((long) i * 136);

                    int productID = fpt.readInt();

                    byte[] productName = new byte[20];
                    fpt.read(productName, 0, 20);

                    byte[] productSupplier = new byte[100];
                    fpt.read(productSupplier, 0, 100);

                    double productPrice = fpt.readDouble();
                    int productStock = fpt.readInt();

                    if (productPrice >= min && productPrice <= max) {
                        result.append(productID).append(", ")
                                .append(new String(productName).trim()).append(", ")
                                .append(new String(productSupplier).trim()).append(", ")
                                .append(productPrice).append(", ")
                                .append(productStock)
                                .append("\n");
                    }
                }

            } catch (IOException e) {
                throw new RuntimeException(e);
            }

            if (result.length() == 0) {
                return "No products found in this price range.";
            }

            return result.toString();
        }

        public int getStock() {
            return stock;
        }

        public void addStock(int stock) {
            this.stock += stock;
        }

        public void sell(int amount) {
            this.stock -= amount;
        }

        public String name() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public int getId() {
            return id;
        }

        public void setId(int id) {
            this.id = id;
        }

        public String getSupplier() {
            return supplier;
        }

        public void setSupplier(String supplier) {
            this.supplier = supplier;
        }

        public double getPrice() {
            return price;
        }

        public void setPrice(double price) {
            this.price = price;
        }
    }
}
