package SOLID_PRINCIPLES.LISKOV_SUBSTITUTION_PRINCIPLE.BAD_CODE;

public class Main {
    public static void main(String[] args) {
        Duck duck=new Duck();
        duck.fly();

        Ostrich ostrich=new Ostrich();
        ostrich.fly(); 
    }
    
}
