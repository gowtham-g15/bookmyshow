package PARKING_LOT;

public class Ticket {
    String ticketId;
    Vehicle vehicle;
    Parking_Spot parkingSpot;
    long entryTime;
    long exitTime;

    Ticket(String ticketId, Vehicle vehicle, Parking_Spot parkingSpot, long entryTime) {
        this.ticketId = ticketId;
        this.vehicle = vehicle;
        this.parkingSpot = parkingSpot;
        this.entryTime = entryTime;
    }
    
}
