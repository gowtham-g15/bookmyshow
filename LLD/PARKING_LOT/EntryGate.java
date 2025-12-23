package PARKING_LOT;

public class EntryGate {
    Parkinglot parkinglot;
    public EntryGate(Parkinglot parkinglot) {
        this.parkinglot = parkinglot;
    }
    public Ticket parkVehicle(Vehicle vehicle) {
        return parkinglot.parkVehicle(vehicle);
    } 
}
