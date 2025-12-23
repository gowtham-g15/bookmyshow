package SOLID_PRINCIPLES.SINGLE_RESPONSIBILITY_PRINCIPLE.GOOD_CODE;

public class Invoice {
    private double amount;
    public Invoice(double amt) {
        this.amount = amt;
    }

    public void generateInvoice() {
        System.out.println("Generating invoice for amount: " + amount);
    }

    public double getAmount(){
        return this.amount;
    }
}
