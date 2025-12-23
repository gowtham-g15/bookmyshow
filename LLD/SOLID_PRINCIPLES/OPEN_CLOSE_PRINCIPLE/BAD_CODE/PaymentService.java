package SOLID_PRINCIPLES.OPEN_CLOSE_PRINCIPLE.BAD_CODE;

public class PaymentService {
    public void pay(String paymentType,double amt){
        if(paymentType.equals("UPI")){
            System.out.println("paid using upi "+amt);
        }
        else if(paymentType.equals("Debit card")){
            System.out.println("paid using debit card "+amt);
        }
        else{
            throw new IllegalArgumentException("Invalid payment type");
        }
    }
}
