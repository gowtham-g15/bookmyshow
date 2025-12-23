package PATTERN.Singleton_Desgin;

public class Main {
    public static void main(String[] args) {
        Single singleObject = Single.getInstance();
        singleObject.showMessage();
    }
}
