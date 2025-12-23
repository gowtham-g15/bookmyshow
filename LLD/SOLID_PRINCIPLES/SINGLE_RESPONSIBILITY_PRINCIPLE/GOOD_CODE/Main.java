package SOLID_PRINCIPLES.SINGLE_RESPONSIBILITY_PRINCIPLE.GOOD_CODE;

public class Main {
    public static void main(String[] args) {
        Invoice inv=new Invoice(555.45);
        inv.generateInvoice();
        InvoiceDB db=new InvoiceDB();
        db.saveToDb(inv);
        EmailService em=new EmailService();
        em.sendEmail();
    }
}
