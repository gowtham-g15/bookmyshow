package SOLID_PRINCIPLES.LISKOV_SUBSTITUTION_PRINCIPLE.GOOD_CODE;

public class Ostrich extends Bird implements WalkBird{
    public void walk(){
        System.out.println("walking");
    }
    
}
