public class G2OOPAuthor {

    public static void main(String[] args) {
        
      Author a1 = new Author("Tan Ah Teck", "ahteck@nowhere.com");
      System.out.println(a1);

      a1.setEmail("ahteck@somewhere.com");
      System.out.println(a1);
      System.out.println("name is: " + a1.getName());
      System.out.println("email is: " + a1.getEmail());

      
      Book b1 = new Book("12345", "Java for dummies", a1, 8.8, 88);
      System.out.println(b1);

      b1.setPrice(9.9);
      b1.setQty(99);
      System.out.println(b1);
      System.out.println("isbn is: " + b1.getIsbn());
      System.out.println("name is: " + b1.getName());
      System.out.println("price is: " + b1.getPrice());
      System.out.println("qty is: " + b1.getQty());
      System.out.println("author is: " + b1.getAuthor());  
      System.out.println("author's name: " + b1.getAuthorName());
      System.out.println("author's name: " + b1.getAuthor().getName());
      System.out.println("author's email: " + b1.getAuthor().getEmail());
    }
    
}
class Author{
    private String name;
    private String email;
    
    public Author(String name, String email){
        this.name = name;
        this.email = email;
    }
    
    public String getName(){
        return name;
    }
    
    public String getEmail(){
        return email;
    }
    
    public void setEmail(String email){
        this.email = email;
    }
    
    public String toString(){
      return name + " (" + email + ")";    
        
    }
   
}
class Book{
    private String isbn;
    private String name;
    private Author author;
    private double price;
    private int qty = 0;
    
    public Book (String isbn, String name, Author author, double price){
        this.isbn = isbn;
        this.name = name;
        this.author = author;
        this.price = price;
    }
    
    public Book (String isbn, String name, Author author, double price, int qty){
        this.isbn = isbn;
        this.name = name;
        this.author = author;
        this.price = price;
        this.qty = qty;
    }
    
    public String getIsbn(){
        return isbn;
    }
    
    public String getName(){
        return name;
    }
    
    public Author getAuthor(){
        return author;
    }
    
    public double getPrice(){
        return price;
    }
    
    public int getQty(){
        return qty;
    }
    
    public void setPrice(double price){
        this.price = price;
    }
    
    public void setQty(int qty){
        this.qty = qty;
    }
    
    public String getAuthorName(){
       return author.getName(); 
    }
    
    public String toString (){
        return name + " by " + author.getName() + " (" + author.getEmail() + ")";
    }
    
}
/* Tan Ah Teck (ahteck@nowhere.com)
Tan Ah Teck (ahteck@somewhere.com)
name is: Tan Ah Teck
email is: ahteck@somewhere.com
Java for dummies by Tan Ah Teck (ahteck@somewhere.com)
Java for dummies by Tan Ah Teck (ahteck@somewhere.com)
isbn is: 12345
name is: Java for dummies
price is: 9.9
qty is: 99
author is: Tan Ah Teck (ahteck@somewhere.com)
author's name: Tan Ah Teck
author's name: Tan Ah Teck
author's email: ahteck@somewhere.com */
