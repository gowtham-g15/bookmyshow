package SOLID_PRINCIPLES.OPEN_CLOSE_PRINCIPLE.BAD_CODE;

public class Main {
    public static void main(String[] args) {
        PaymentService ps=new PaymentService();
        ps.pay("UPI",4500);
        ps.pay("Debit card",3200);
    }
}
