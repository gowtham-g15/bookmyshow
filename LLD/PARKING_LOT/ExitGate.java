package PARKING_LOT;

public class ExitGate {
    Parkinglot parkinglot;
    public ExitGate(Parkinglot parkinglot) {
        this.parkinglot = parkinglot;
    }
    public void unparkVehicle(Ticket ticket) {
        parkinglot.unparkVehicle(ticket);
    }
    
}
