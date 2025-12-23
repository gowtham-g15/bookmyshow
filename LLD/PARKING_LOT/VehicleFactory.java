package PARKING_LOT;

public class VehicleFactory {
    public static Vehicle createVehicle(VehicleType type, String numberPlate) {
        switch (type) {
            case TWO_WHEELER:
                return new Two_wheeler(numberPlate);
            case FOUR_WHEELER:
                return new Four_Wheeler(numberPlate);
            default:
                throw new IllegalArgumentException("Invalid vehicle type");
        }
    }
    
}
