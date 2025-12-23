package PATTERN.Decorator;

public class Main {
    public static void main(String[] args) {
        Pizza pizza = new PlainPizza();
        System.out.println("Base Cost: " + pizza.getCost());
        pizza = new Cheese(pizza);
        System.out.println("After adding Cheese: " + pizza.getCost());
        pizza = new Olive(pizza);
        System.out.println("After adding Olive: " + pizza.getCost());
        System.out.println("Total Cost: " + pizza.getCost());



    }
}
