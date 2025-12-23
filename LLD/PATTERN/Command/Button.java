package PATTERN.Command;

public class Button {
    private Command c;

    public Button(Command c) {
        this.c = c;
    }

    public void press() {
        c.execute();
    }
    public void undo() {
        c.undo();
    }
    
}
