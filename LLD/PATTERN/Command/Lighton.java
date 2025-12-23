package PATTERN.Command;

public class Lighton implements Command {
    private Light light;

    public Lighton(Light light) {
        this.light = light;
    }

    public void execute() {
        light.on();
    }
    public void undo() {
        light.off();
    }   
    
}
