import java.util.*;
import java.util.ArrayList;

public class G3OOPAdventureGame {
    public static void main(String[] args) {
        Player p1 = new Player("Float");
        Player p2 = new Player("BABA");
        System.out.println("--------------------------------");
        System.out.println("Player: "+p1.getName());
        System.out.println("Player Id: "+p1.getId());
        System.out.println("Level: "+p1.getLevel() + " Money: " + p1.getMoney());
        System.out.println("--------------------------------");
        System.out.println("Player: "+p2.getName());
        System.out.println("Player Id: "+p2.getId());
        System.out.println("Level: "+p2.getLevel() + " Money: " + p2.getMoney());
        System.out.println("--------------------------------");
        Geo ZhongLi = new Geo("Zhong Li", 3);
        Anemo Venti = new Anemo("Venti", 2);
        Electro RaidenShogun = new Electro("Raiden Shogun", 3);
        Electro Beidou = new Electro("Beidou", 1);
        p1.adventure(Beidou);
        p1.buyCharacter(RaidenShogun);
        p1.buyCharacter(Beidou);
        System.out.println("--------------------------------");
        System.out.println("Player: "+p1.getName());
        System.out.println("Player Id: "+p1.getId());
        System.out.println("Level: "+p1.getLevel() + " Money: " + p1.getMoney());
        System.out.println("--------------------------------");
        System.out.println("Character: "+ Beidou.getName() + " Level: " +Beidou.getLevel());
        p1.adventure(Beidou);
        System.out.println("--------------------------------");
        System.out.println("Player: "+p1.getName());
        System.out.println("Player Id: "+p1.getId());
        System.out.println("Level: "+p1.getLevel() + " Money: " + p1.getMoney());
        System.out.println("--------------------------------");
       
        Enemy e1 = new Enemy(10);
        System.out.println(e1.getHealthPoint());
        Beidou.electricCurrent(e1);
        System.out.println(e1.getHealthPoint());
        Beidou.electricCurrent(e1);
        System.out.println("--------------------------------");
        p1.adventure(RaidenShogun);
        p1.buyCharacter(ZhongLi);
        p1.getAllCharacter();
        p1.adventure(ZhongLi);
        p1.adventure(ZhongLi);
        p1.buyCharacter(RaidenShogun);
        System.out.println("--------------------------------");
        Enemy e2 = new Enemy(5);
        System.out.println("Enemy Health: "+e2.getHealthPoint());
        System.out.println("Character: "+ ZhongLi.getName() + " Level: " +ZhongLi.getLevel());
        ZhongLi.stoneStatue(e2);
        System.out.println("Character: "+ ZhongLi.getName() + " Level: " +ZhongLi.getLevel());
        System.out.println("--------------------------------");
        Anemo RiceShower = new Anemo("Rice Shower",500);
        p1.buyCharacter(RiceShower);
    }
}

class Player {
    private int id;
    private String name;
    private int level;
    private int money;
    private ArrayList<Character> characters;
    public int playerCount = 0;
    
    
    public Player(String name){
        this.name = name;
        this.money = 10;
        this.level = 1;
        this.id = playerCount;
        playerCount++;
        
        characters = new ArrayList<>();
    }
    
    public int getId(){
        return id;
    }
    public String getName(){
        return name;
    }
    
    public int getLevel(){
        return level;
    }
    
    public int getMoney (){
        return money;
    }
    
    public void setName (String name){
        this.name = name;
    }
    
    public void adventure(Character character){
        if(characters.size() == 0){
            System.out.println("You do not own any character");
            return;
        } 
        
        if(!characters.contains(character)){
            System.out.println("You do not own this character");
            return;
        } 
            this.level += 5;
            character.increaseLevel(5);
            this.money += 10;
        
    }
    
    public void buyCharacter (Character character){
        
        int cost = 0;
        if(character.getRank() <= 3 && character.getRank() >= 1){
        cost = character.getRank() * 5;
        } else {
            System.out.println("The rank of this character are not supported");
            return;
        }
        
        if(money < cost){
            System.out.println("You do not have enough money");
            return;
        }
        money -= cost;
        characters.add(character);
    }
    
    public void getAllCharacter(){
        /*for(int i = 0; i < characters.size(); i++){
            System.out.println(characters.get(i));
        }*/
        
        for(Character c : characters){
            System.out.println(c.getName());
        }
    }
}


abstract class Character {
    protected String name;
    protected int level;
    protected int rank;
    
    public Character(String name, int rank){
      this.name = name;
      this.level = 1;
      this.rank = rank;
    }
    public String getName(){
        return name;
    }
    public int getLevel (){
        return level;
    }
    public void increaseLevel(int level){
        this.level += level;
    }
    public int getRank(){
        return rank;
    }
}

class Geo extends Character {
    public Geo (String name, int rank){
        super(name, rank);
    }
    
    public void stoneStatue(Enemy enemy){
        double attack = (level * 0.2) + (rank * 2);
        enemy.setHealthPoint(enemy.getHealthPoint() - attack);
        
        if (enemy.getHealthPoint() <= 0){
            System.out.println("You defeated an enemy");
            increaseLevel(1);
        }
    }
    
}

class Anemo extends Character {
    public Anemo (String name, int rank){
        super(name, rank);
    }
    
    public void windFlow(Enemy enemy){
        double attack = (level * 0.5) + (rank * 1.5);
        enemy.setHealthPoint(enemy.getHealthPoint() - attack);
        if (enemy.getHealthPoint() <= 0){
            System.out.println("You defeated an enemy");
            increaseLevel(1);
        }
    }
    
}

class Electro extends Character {
    public Electro (String name, int rank){
        super(name, rank);
    }
    
    public void electricCurrent (Enemy enemy){
        double attack = (level * 0.1) + (rank * 2) + 5;
        enemy.setHealthPoint(enemy.getHealthPoint() - attack);
        if (enemy.getHealthPoint() <= 0){
            System.out.println("You defeated an enemy");
            increaseLevel(1);
        }
    }
    
}

class Enemy {
    private double healthPoint;
    
    public Enemy(double healthPoint){
        this.healthPoint = healthPoint;
    }
    
    public double getHealthPoint(){
        return healthPoint;
    }
    
    public void setHealthPoint(double healthPoint){
        this.healthPoint = healthPoint;
    }
}

