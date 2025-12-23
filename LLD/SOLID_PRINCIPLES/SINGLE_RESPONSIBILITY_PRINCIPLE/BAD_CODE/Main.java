package SOLID_PRINCIPLES.SINGLE_RESPONSIBILITY_PRINCIPLE.BAD_CODE;

public class Main {
     public static void main(String[] args) {
        Invoice inv=new Invoice(22.100);
        inv.genrateInvoice();
        inv.savetoDb();
        inv.sendEmail();
    }
}
