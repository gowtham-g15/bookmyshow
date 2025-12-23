package SOLID_PRINCIPLES.SINGLE_RESPONSIBILITY_PRINCIPLE.BAD_CODE;

public class Invoice{
    private double amount;
    public Invoice(double amt){
        this.amount = amt;
    }

    public void genrateInvoice() {
        System.out.println("Generating invoice for amount: " + amount);
    }

    public void savetoDb() {
        System.out.println("saved to db");
    }

    public void sendEmail() {
        System.out.println("Sending invoice via email");
    }
}
