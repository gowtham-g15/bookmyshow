package PARKING_LOT;
import java.util.List;

public class Floor {
    int floorNumber;
    List<Parking_Spot> parkingSpots;
    
    public Floor(int floorNumber, List<Parking_Spot> parkingSpots) {
        this.floorNumber = floorNumber;
        this.parkingSpots = parkingSpots;
    }
    public Parking_Spot getAvailableSpot(VehicleType vehicleType) {
        for (Parking_Spot spot : parkingSpots) {
            if (!spot.isOccupied && spot.Canfit(new Vehicle("", vehicleType))) {
                return spot;
            }
        }
        return null;
    }
}
