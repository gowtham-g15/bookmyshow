package PATTERN.Factory;

public class Factory {
    public Car getCar (String type) {
        if (type.equalsIgnoreCase("BMW")) {
            return new BMW();
        } else if (type.equalsIgnoreCase("Audi")) {
            return new Audi();
        }
        return null; 
    }

}
