package PARKING_LOT;

public class Main {
    public static void main(String[] args) {
        Parkinglot parkinglot = new Parkinglot(3);
        EntryGate entryGate = new EntryGate(parkinglot);
        ExitGate exitGate = new ExitGate(parkinglot);

        Vehicle vehicle1 = new Vehicle("TN38AT5054", VehicleType.FOUR_WHEELER);
        Vehicle vehicle2 = new Vehicle("TN45AT5051", VehicleType.TWO_WHEELER);

        Ticket ticket1 = entryGate.parkVehicle(vehicle1);
        Ticket ticket2 = entryGate.parkVehicle(vehicle2);

        exitGate.unparkVehicle(ticket1);
        exitGate.unparkVehicle(ticket2);
    }
}
