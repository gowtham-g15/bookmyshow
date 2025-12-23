package PATTERN.Decorator;

public class Olive extends Decoratorpizza {

    public Olive(Pizza pizza) {
        super(pizza);
    }

    public int getCost() {
        return pizza.getCost() + 30;
    }
}
