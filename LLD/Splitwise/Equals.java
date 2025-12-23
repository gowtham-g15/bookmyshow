package Splitwise;
import java.util.*;

public class Equals implements SplitStrategy {
    public void calculateSplit(double totalAmount, List<Split> splits) {
        int numberOfSplits = splits.size();
        double equalShare = totalAmount / numberOfSplits;
        for (Split split : splits) {
            split.setAmount(equalShare);
        }
    }

    
}
