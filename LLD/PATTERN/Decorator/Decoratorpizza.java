package PATTERN.Decorator;

public class Decoratorpizza extends PlainPizza {
    Pizza pizza;

    Decoratorpizza(Pizza pizza) {
        this.pizza = pizza;
    }
    public int getCost() {
        return pizza.getCost();
    }
}
