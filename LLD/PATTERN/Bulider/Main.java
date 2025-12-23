package PATTERN.Bulider;

public class Main {
    public static void main(String[] args) {
        User c = new User.Builder()
                .setName("Gowtham")
                .setRollNo(36)
                .setPlace("Coimbatore")
                .build();

        System.out.println(c.getname());
        System.out.println(c.getRollNo());
        System.out.println(c.getPlace());
    }
}
