package PATTERN.Command;

public class Main {
    public static void main(String[] args) {   
        Light light = new Light();
        Command lightOn = new Lighton(light);
        Command lightOff = new Lightoff(light);

        Button lightOnButton = new Button(lightOn);
        Button lightOffButton = new Button(lightOff);

        lightOnButton.press();
        lightOffButton.press();
        lightOffButton.undo();
        lightOnButton.undo();

        Fan fan = new Fan();
        Command fanOn = new Fanon(fan);
        Command fanOff = new Fanoff(fan);

        Button fanOnButton = new Button(fanOn);
        Button fanOffButton = new Button(fanOff);

        fanOnButton.press();
        fanOffButton.press();
        fanOffButton.undo();
        fanOnButton.undo();
        
    }
}
