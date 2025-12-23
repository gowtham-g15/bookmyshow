package PATTERN.Decorator;

public class Cheese extends Decoratorpizza {

    public Cheese(Pizza pizza) {
        super(pizza);
    }

    public int getCost() {
        return pizza.getCost() + 50;
    }
}
