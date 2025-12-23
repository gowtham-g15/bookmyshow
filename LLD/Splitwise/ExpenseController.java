package Splitwise;
import java.util.*;

public class ExpenseController {
private BalanceController balanceController;
public ExpenseController(BalanceController balanceController) {
    this.balanceController = balanceController;
}
public void addExpense(double amount, String paidBy, List<Split> splits, SplitType splitType) {
    SplitStrategy.calculateSplit(amount, splits);

    for(Split s:splits){
        if(!s.getUser().getId().equals(paidBy)){
            balanceController.addtransaction(
                s.getUser().getName(),paidBy, s.getAmount());
            }
        }
    }
}

