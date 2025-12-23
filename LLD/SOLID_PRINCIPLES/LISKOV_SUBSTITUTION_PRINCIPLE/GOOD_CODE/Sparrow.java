package SOLID_PRINCIPLES.LISKOV_SUBSTITUTION_PRINCIPLE.GOOD_CODE;

public class Sparrow extends Bird implements FlyingBird{
    public void fly(){
        System.out.println("flying");
    }
    
}