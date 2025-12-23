package PATTERN.Command;

public class Lightoff implements Command {
    private Light light;

    public Lightoff(Light light) {
        this.light = light;
    }

    public void execute() {
        light.off();
    }
    public void undo() {
        light.on();
    }
    
}
