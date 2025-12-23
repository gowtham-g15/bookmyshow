package Splitwise;
import java.util.*;

public class PercentageStrategy implements SplitStrategy {
    public void calculateSplit(double totalAmount, List<Split> splits) {
        double sum= 0;
        for (Split split : splits) {
            if (split instanceof PercentageSplit) {
                sum+= ((PercentageSplit) split).getPercentage();
            }
        }
        if (sum!= 100) {
            throw new IllegalArgumentException("Total percentage must be 100%");
        }
        for (Split split : splits) {
            if (split instanceof PercentageSplit) {
                double amount = (totalAmount * ((PercentageSplit) split).getPercentage()) / 100;
                split.setAmount(amount);
            }
        }
    }
}
