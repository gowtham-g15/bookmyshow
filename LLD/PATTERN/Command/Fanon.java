package PATTERN.Command;

public class Fanon implements Command {
    private Fan f;

    public Fanon(Fan f) {
        this.f = f;
    }

    public void execute() {
        f.start();
    }
    public void undo() {
        f.stop();
    }
    
}
