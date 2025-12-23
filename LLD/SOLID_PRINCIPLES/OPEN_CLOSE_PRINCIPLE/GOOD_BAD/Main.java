package SOLID_PRINCIPLES.OPEN_CLOSE_PRINCIPLE.GOOD_BAD;

public class Main {
    public static void main(String[] args) {
        Payment pp=new UPI();
        pp.pay(700);

        Payment p=new DebitCard();
        p.pay(900);      
    }
    
}
