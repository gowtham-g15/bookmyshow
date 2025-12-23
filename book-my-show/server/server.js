const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');
const connectDB = require('./db');
const Show = require('./models/Show');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Constants
const HOLD_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds
const SEAT_STATUS = {
  AVAILABLE: 'AVAILABLE',
  HELD: 'HELD',
  BOOKED: 'BOOKED'
};

// Create a new show with seats
app.post('/api/shows', async (req, res) => {
  try {
    const { name, date = new Date(), rows = 5, cols = 6 } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: 'Show name is required' });
    }

    // Generate seats
    const seats = [];
    const rowLetters = ['A', 'B', 'C', 'D', 'E'].slice(0, rows);
    
    for (const row of rowLetters) {
      for (let i = 1; i <= cols; i++) {
        seats.push({
          seatId: `${row}${i}`,
          status: 'AVAILABLE'
        });
      }
    }

    const show = new Show({
      name,
      date,
      seats
    });

    await show.save();
    res.status(201).json(show);
  } catch (error) {
    console.error('Error creating show:', error);
    res.status(500).json({ error: 'Failed to create show' });
  }
});

// Get all shows
app.get('/api/shows', async (req, res) => {
  try {
    const shows = await Show.find({}).select('-seats');
    res.json(shows);
  } catch (error) {
    console.error('Error getting shows:', error);
    res.status(500).json({ error: 'Failed to get shows' });
  }
});

// Get show details with seats
app.get('/api/shows/:showId', async (req, res) => {
  try {
    const show = await Show.findById(req.params.showId);
    if (!show) {
      return res.status(404).json({ error: 'Show not found' });
    }
    res.json(show);
  } catch (error) {
    console.error('Error getting show:', error);
    res.status(500).json({ error: 'Failed to get show' });
  }
});

// Get all seats for a show
app.get('/api/shows/:showId/seats', async (req, res) => {
  try {
    const show = await Show.findById(req.params.showId);
    if (!show) {
      return res.status(404).json({ error: 'Show not found' });
    }
    res.json(show.seats);
  } catch (error) {
    console.error('Error getting seats:', error);
    res.status(500).json({ error: 'Failed to get seats' });
  }
});

// Hold a seat
app.post('/api/shows/:showId/hold', async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  
  try {
    const { showId } = req.params;
    const { seatId, userName } = req.body;
    
    if (!seatId || !userName) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ error: 'Seat ID and user name are required' });
    }

    const show = await Show.findById(showId).session(session);
    if (!show) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ error: 'Show not found' });
    }

    const seatIndex = show.seats.findIndex(s => s.seatId === seatId);
    if (seatIndex === -1) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ error: 'Seat not found' });
    }

    const seat = show.seats[seatIndex];
    if (seat.status !== 'AVAILABLE') {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ error: 'Seat is not available' });
    }

    const holdId = uuidv4();
    const holdExpiresAt = new Date(Date.now() + HOLD_DURATION);
    
    // Update seat status
    show.seats[seatIndex].status = 'HELD';
    show.seats[seatIndex].holdId = holdId;
    show.seats[seatIndex].holdExpiresAt = holdExpiresAt;
    show.seats[seatIndex].bookedBy = userName;

    await show.save({ session });
    await session.commitTransaction();
    session.endSession();

    // Schedule release of hold if not confirmed
    setTimeout(async () => {
      const releaseSession = await mongoose.startSession();
      releaseSession.startTransaction();
      try {
        const currentShow = await Show.findById(showId).session(releaseSession);
        const currentSeat = currentShow.seats.find(s => s.seatId === seatId);
        
        if (currentSeat && currentSeat.status === 'HELD' && currentSeat.holdId === holdId) {
          currentSeat.status = 'AVAILABLE';
          currentSeat.holdId = null;
          currentSeat.holdExpiresAt = null;
          currentSeat.bookedBy = null;
          
          await currentShow.save({ session: releaseSession });
          await releaseSession.commitTransaction();
          io.to(showId).emit('seatUpdated', { showId, seat: currentSeat });
        }
      } catch (error) {
        console.error('Error in hold timeout:', error);
        await releaseSession.abortTransaction();
      } finally {
        releaseSession.endSession();
      }
    }, HOLD_DURATION);

    res.json({ 
      success: true, 
      holdId,
      expiresAt: holdExpiresAt,
      seat: show.seats[seatIndex].toObject()
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error('Error holding seat:', error);
    res.status(500).json({ error: 'Failed to hold seat' });
  }
});

// Confirm booking
app.post('/api/shows/:showId/confirm', async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  
  try {
    const { showId } = req.params;
    const { seatId, holdId } = req.body;
    
    if (!seatId || !holdId) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ error: 'Seat ID and hold ID are required' });
    }

    const show = await Show.findById(showId).session(session);
    if (!show) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ error: 'Show not found' });
    }

    const seatIndex = show.seats.findIndex(s => s.seatId === seatId);
    if (seatIndex === -1) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ error: 'Seat not found' });
    }

    const seat = show.seats[seatIndex];
    if (seat.status !== 'HELD' || seat.holdId !== holdId) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ error: 'Invalid hold ID or seat is not held' });
    }

    // Update seat status to booked
    show.seats[seatIndex].status = 'BOOKED';
    show.seats[seatIndex].bookedAt = new Date();
    show.seats[seatIndex].holdId = null;
    show.seats[seatIndex].holdExpiresAt = null;

    await show.save({ session });
    await session.commitTransaction();
    session.endSession();

    // Notify all clients about the seat update
    io.to(showId).emit('seatUpdated', { showId, seat: show.seats[seatIndex] });

    res.json({ 
      success: true, 
      seat: show.seats[seatIndex].toObject()
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error('Error confirming booking:', error);
    res.status(500).json({ error: 'Failed to confirm booking' });
  }
});

// Release a held seat
app.post('/api/shows/:showId/release', async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  
  try {
    const { showId } = req.params;
    const { seatId, holdId } = req.body;
    
    if (!seatId || !holdId) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ error: 'Seat ID and hold ID are required' });
    }

    const show = await Show.findById(showId).session(session);
    if (!show) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ error: 'Show not found' });
    }

    const seatIndex = show.seats.findIndex(s => s.seatId === seatId);
    if (seatIndex === -1) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ error: 'Seat not found' });
    }

    const seat = show.seats[seatIndex];
    if (seat.status !== 'HELD' || seat.holdId !== holdId) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ error: 'Invalid hold ID or seat is not held' });
    }

    // Reset seat to available
    show.seats[seatIndex].status = 'AVAILABLE';
    show.seats[seatIndex].holdId = null;
    show.seats[seatIndex].holdExpiresAt = null;
    show.seats[seatIndex].bookedBy = null;

    await show.save({ session });
    await session.commitTransaction();
    session.endSession();

    // Notify all clients about the seat update
    io.to(showId).emit('seatUpdated', { showId, seat: show.seats[seatIndex] });

    res.json({ 
      success: true, 
      seat: show.seats[seatIndex].toObject()
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error('Error releasing seat:', error);
    res.status(500).json({ error: 'Failed to release seat' });
  }
});

// WebSocket connection
io.on('connection', (socket) => {
  console.log('A user connected');
  
  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
  
  socket.on('joinShow', (showId) => {
    socket.join(showId);
    console.log(`User joined show ${showId}`);
  });
});

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB');
    
    const PORT = process.env.PORT || 3001;
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();