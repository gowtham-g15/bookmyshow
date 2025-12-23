package PATTERN.Factory;

public class Main {
    public static void main(String[] args) {
        Factory Factory = new Factory();
        Factory.getCar("BMW").drive();
        Factory.getCar("AUDI").drive();
    }
}
