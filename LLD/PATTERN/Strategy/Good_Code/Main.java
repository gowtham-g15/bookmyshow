package PATTERN.Strategy.Good_Code;

public class Main {
    public static void main(String[] args) {
        Payment st = new Payment();
        st.setStrategy(new CardPayment());
        st.pay(1000);
        st.setStrategy(new UpiPayment());
        st.pay(2000);
        st.setStrategy(new NetBankingPayment());
        st.pay(3000);
        
    }
}

