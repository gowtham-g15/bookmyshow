package SOLID_PRINCIPLES.OPEN_CLOSE_PRINCIPLE.GOOD_BAD;

public class UPI implements Payment{
    public void pay(double amount){
        System.out.println("paid using UPI "+amount);
    }
}
