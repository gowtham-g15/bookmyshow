package PATTERN.Strategy.Good_Code;


class CardPayment implements PaymentStrategy {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " using CARD");
    }
}

class UpiPayment implements PaymentStrategy {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " using UPI");
    }
}

class NetBankingPayment implements PaymentStrategy {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " using NET BANKING");
    }
}
