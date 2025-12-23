package PARKING_LOT;
import java.util.List;

public class Parkinglot {
    List<Floor> floors;
    public Parkinglot(int numFloors) {
        this.floors = new java.util.ArrayList<>();
        for (int i = 0; i < numFloors; i++) {
            this.floors.add(new Floor(i, null));
        }
    }
    private  Parkinglot instance;
    public Parkinglot getInstance(int floors) {
        if (instance == null) {
            instance = new Parkinglot(floors);
        }
        return instance;
    }
    public Ticket parkVehicle(Vehicle vehicle) {
        for (Floor floor : floors) {
            Parking_Spot spot = floor.getAvailableSpot(vehicle.type);
            if (spot != null) {
                spot.isOccupied = true;
                return new Ticket(null, vehicle, spot, 0);
            }
        }
        return null; 
    }
    public void unparkVehicle(Ticket ticket) {
        Parking_Spot spot = ticket.parkingSpot;
        spot.isOccupied = false;
    }
}
