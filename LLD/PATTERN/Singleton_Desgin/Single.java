package PATTERN.Singleton_Desgin;

class Single {
    private static Single ins;  

    private Single() {
    }

    public static Single getInstance() {
        if (ins == null) {         
            ins = new Single();
        }
        return ins;   
    }

    public void showMessage() {
        System.out.println("Singleton object is working!");

    }
}

