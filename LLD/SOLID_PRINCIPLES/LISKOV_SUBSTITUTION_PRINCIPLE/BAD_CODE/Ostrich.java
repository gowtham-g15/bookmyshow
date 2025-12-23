package SOLID_PRINCIPLES.LISKOV_SUBSTITUTION_PRINCIPLE.BAD_CODE;

public class Ostrich extends Bird{
    public void fly(){
        throw new UnsupportedOperationException("Ostrich can't fly");
    }
}
