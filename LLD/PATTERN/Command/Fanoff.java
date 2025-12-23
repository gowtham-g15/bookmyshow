package PATTERN.Command;

public class Fanoff implements Command {
    private Fan f;

    public Fanoff(Fan f) {
        this.f = f;
    }

    public void execute() {
        f.stop();
    }
    public void undo() {
        f.start();
    }
}
