package PARKING_LOT;
  
public class Parking_Spot {
    String Spot_Type;
    SpotType type;
    boolean isFree = true;
    Ticket parkedVehicle;
    int id;
    public boolean isOccupied;

    public Parking_Spot(SpotType type, int id) {
        this.id = id;
        this.type = type;
    }

    public boolean Canfit(Vehicle parkedVehicle) {
        if (parkedVehicle.type == VehicleType.FOUR_WHEELER && type == SpotType.FOUR_WHEELER_Spot) {
            return true;
        }
        if (parkedVehicle.type == VehicleType.TWO_WHEELER && type == SpotType.TWO_WHEELER_Spot) {
            return true;
        }
        return false;
    }

    public Ticket parkVehicle(Ticket vehicle) {
        this.parkedVehicle = vehicle;
        this.isFree = false;
        return null;
    }

    public void removeVehicle() {
        this.parkedVehicle = null;
        this.isFree = true;
    }

}