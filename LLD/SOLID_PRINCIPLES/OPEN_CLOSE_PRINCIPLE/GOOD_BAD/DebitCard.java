package SOLID_PRINCIPLES.OPEN_CLOSE_PRINCIPLE.GOOD_BAD;

public class DebitCard implements Payment{
    public void pay(double amount){
        System.out.println("paid using Debit Card "+amount);
    }
    
}
