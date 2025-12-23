package Splitwise;
import java.util.*;

public class BalanceController {
    Map<String,Map<String,Balance>>sheet=new HashMap<>();
    public void addtransaction(String paidBy,String paidTo,double amount){
    sheet.putIfAbsent(paidBy,new HashMap<>());
    sheet.putIfAbsent(paidTo,new HashMap<>());

    sheet.get(paidBy).putIfAbsent(paidTo,new Balance());
    sheet.get(paidTo).putIfAbsent(paidBy,new Balance());

    sheet.get(paidBy).get(paidTo).owe+=amount;
    sheet.get(paidTo).get(paidBy).getback+=amount;
    }
    public void showUserBalance(User user){
        String userId =user.getId();
        System.out.println(user);
        boolean owes=false;
        for(var e:sheet.getOrDefault(userId,new HashMap<>()).entrySet()){
            double net=e.getValue().owe-e.getValue().getback;
            if(net>0){
                owes=true;
                System.out.println("Owes "+e.getKey()+" : "+net);
            }
        }
        if(!owes){
            System.out.println("No balances");
        }
        System.out.println("\n"+user.getName()+ "Gets back:");
        boolean getsback=false;
        for(var e:sheet.getOrDefault(userId,new HashMap<>()).entrySet()){
            double net=e.getValue().getback-e.getValue().owe;
            if(net>0){
                getsback=true;
                System.out.println("Gets back "+e.getKey()+" : "+net);
            }
        }
        if(!getsback){
            System.out.println("No balances");
        }
    }
}