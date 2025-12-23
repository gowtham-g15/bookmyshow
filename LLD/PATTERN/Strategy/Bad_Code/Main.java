package PATTERN.Strategy.Bad_Code;

public class Main {
    public static void main(String[] args) {
        Payment payment = new Payment();
        payment.pay("CREDIT_CARD", 100.0);
        payment.pay("PAYPAL", 50.0);
        payment.pay("BITCOIN", 200.0);
        payment.pay("CASH", 30.0);
    }
}
