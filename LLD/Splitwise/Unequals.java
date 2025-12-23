package Splitwise;
import java.util.*;

public class Unequals implements SplitStrategy {
    public void calculateSplit(double totalAmount, List<Split> splits) {
        double sum = 0.0;
        for (Split split : splits) {
            sum += split.getAmount();
        }
        if(sum != totalAmount) {
            throw new RuntimeException("The sum of individual amounts does not equal the total amount.");
        }
    }
}
