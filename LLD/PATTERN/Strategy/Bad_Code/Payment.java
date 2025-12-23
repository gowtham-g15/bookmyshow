package PATTERN.Strategy.Bad_Code;

public class Payment {
    public void pay(String paymentMethod, double amount) {
        if (paymentMethod.equals("CREDIT_CARD")) {
            System.out.println("Processing credit card payment of $" + amount);
        } else if (paymentMethod.equals("PAYPAL")) {
            System.out.println("Processing PayPal payment of $" + amount);
        } else if (paymentMethod.equals("BITCOIN")) {
            System.out.println("Processing Bitcoin payment of $" + amount);
        } else {
            System.out.println("Unsupported payment method: " + paymentMethod);
        }
    }
}
