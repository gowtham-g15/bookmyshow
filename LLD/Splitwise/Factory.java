package Splitwise;

public class Factory {
    public static SplitStrategy getSplitStrategy(SplitType splitType) {
        switch (splitType) {
            case EQUAL:
                return new Equals();
            case UNEQUAL:
                return new Unequals();
            case PERCENTAGE:
                return new PercentageStrategy();
            default:
                throw new IllegalArgumentException("Invalid Split Type");
        }
    }
    
}
