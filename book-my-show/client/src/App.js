import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import './App.css';

const API_URL = 'http://localhost:3001';

function App() {
  const [showId, setShowId] = useState('');
  const [seats, setSeats] = useState({});
  const [selectedSeat, setSelectedSeat] = useState('');
  const [userName, setUserName] = useState('');
  const [currentHold, setCurrentHold] = useState(null);
  const [socket, setSocket] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  // Initialize socket connection
  useEffect(() => {
    const newSocket = io('http://localhost:3001');
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  // Listen for seat updates
  useEffect(() => {
    if (!socket) return;

    socket.on('seat_updated', ({ seat }) => {
      setSeats(prevSeats => ({
        ...prevSeats,
        [seat.seatId]: seat
      }));
    });

    return () => {
      socket.off('seat_updated');
    };
  }, [socket]);

  // Create a new show
  const createShow = async () => {
    try {
      const response = await axios.post(`${API_URL}/api/shows`);
      setShowId(response.data.showId);
      loadShow(response.data.showId);
    } catch (error) {
      console.error('Error creating show:', error);
    }
  };

  // Load show data
  const loadShow = async (id) => {
    try {
      const response = await axios.get(`${API_URL}/api/shows/${id}`);
      setSeats(response.data.seats);
      if (socket) {
        socket.emit('join_show', id);
      }
    } catch (error) {
      console.error('Error loading show:', error);
    }
  };

  // Handle seat selection
  const handleSeatSelect = (seatId) => {
    if (!seatId) {
      setStatusMessage('No seat selected');
      return;
    }
    
    setSelectedSeat(seatId);
    const seat = seats[seatId];
    
    if (!seat) {
      setStatusMessage('Seat information not available');
      return;
    }
    
    if (seat.status === 'BOOKED') {
      setStatusMessage('This seat is already booked.');
    } else if (seat.status === 'HELD') {
      if (seat.holdExpiresAt > Date.now()) {
        setStatusMessage(`Seat is currently held by ${seat.heldBy || 'someone'} until ${new Date(seat.holdExpiresAt).toLocaleTimeString()}`);
      } else {
        setStatusMessage('This seat was previously held but is now available.');
      }
    } else {
      setStatusMessage('Seat is available.');
    }
  };

  // Hold a seat
  const handleHoldSeat = async () => {
    if (!selectedSeat || !userName) return;
    
    try {
      const response = await axios.post(`${API_URL}/api/shows/${showId}/hold`, {
        seatId: selectedSeat,
        userName
      });
      
      setCurrentHold({
        seatId: selectedSeat,
        holdId: response.data.holdId,
        expiresAt: response.data.holdExpiresAt
      });
      
      setStatusMessage(`Seat ${selectedSeat} is now held by you until ${new Date(response.data.holdExpiresAt).toLocaleTimeString()}`);
    } catch (error) {
      setStatusMessage(error.response?.data?.error || 'Error holding seat');
    }
  };

  // Confirm booking
  const handleConfirmBooking = async () => {
    if (!currentHold) return;
    
    try {
      await axios.post(`${API_URL}/api/shows/${showId}/confirm`, {
        seatId: currentHold.seatId,
        holdId: currentHold.holdId
      });
      
      setStatusMessage(`Seat ${currentHold.seatId} has been successfully booked!`);
      setCurrentHold(null);
    } catch (error) {
      setStatusMessage(error.response?.data?.error || 'Error confirming booking');
    }
  };

  // Release hold
  const handleReleaseHold = async () => {
    if (!currentHold) return;
    
    try {
      await axios.post(`${API_URL}/api/shows/${currentHold.seatId}/release`, {
        seatId: currentHold.seatId,
        holdId: currentHold.holdId
      });
      
      setStatusMessage(`Hold on seat ${currentHold.seatId} has been released.`);
      setCurrentHold(null);
    } catch (error) {
      setStatusMessage(error.response?.data?.error || 'Error releasing hold');
    }
  };

  // Render seat grid
  const renderSeats = () => {
    const rows = ['A', 'B', 'C', 'D', 'E'];
    const cols = 6;
    
    return (
      <div className="seats-grid">
        {rows.map(row => (
          <div key={row} className="seat-row">
            {Array.from({ length: cols }, (_, i) => {
              const seatId = `${row}${i + 1}`;
              const seat = seats[seatId] || { status: 'AVAILABLE' };
              
              let seatClass = 'seat';
              if (seat.status === 'BOOKED') {
                seatClass += ' booked';
              } else if (seat.status === 'HELD') {
                seatClass += ' held';
              }
              
              if (selectedSeat === seatId) {
                seatClass += ' selected';
              }
              
              return (
                <button
                  key={seatId}
                  className={seatClass}
                  onClick={() => handleSeatSelect(seatId)}
                  disabled={seat.status === 'BOOKED'}
                >
                  {seatId}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Book My Show</h1>
      </header>
      
      <div className="controls">
        <button onClick={createShow}>Seed Show + 30 Seats</button>
        <button onClick={() => loadShow(showId)}>Refresh Seats</button>
        
        <div className="show-info">
          <label>Show ID:</label>
          <input type="text" value={showId} readOnly />
        </div>
        
        <div className="seat-selection">
          <label>Seat:</label>
          <select 
            value={selectedSeat} 
            onChange={(e) => handleSeatSelect(e.target.value)}
          >
            <option value="">Select a seat</option>
            {Object.keys(seats).map(seatId => (
              <option key={seatId} value={seatId} disabled={seats[seatId]?.status === 'BOOKED'}>
                {seatId} {seats[seatId]?.status === 'BOOKED' ? '(Booked)' : ''}
              </option>
            ))}
          </select>
        </div>
        
        <div className="user-input">
          <label>Name:</label>
          <input 
            type="text" 
            value={userName} 
            onChange={(e) => setUserName(e.target.value)} 
            placeholder="Enter your name"
          />
        </div>
        
        <div className="actions">
          <button 
            onClick={handleHoldSeat}
            disabled={!selectedSeat || !userName || (seats[selectedSeat]?.status === 'BOOKED')}
          >
            Checkout (Hold Seat)
          </button>
          
          <button 
            onClick={handleConfirmBooking}
            disabled={!currentHold}
            className="confirm-button"
          >
            Confirm (mock payment)
          </button>
          
          <button 
            onClick={handleReleaseHold}
            disabled={!currentHold}
            className="cancel-button"
          >
            Cancel Hold
          </button>
        </div>
        
        <div className="status">
          <h3>Status:</h3>
          <p>{statusMessage || 'Select a seat to see details'}</p>
        </div>
        
        {selectedSeat && seats[selectedSeat] && (
          <div className="seat-snapshot">
            <h3>Seat Snapshot:</h3>
            <pre>{JSON.stringify(seats[selectedSeat], null, 2)}</pre>
          </div>
        )}
      </div>
      
      <div className="seats-container">
        <h2>All Seats</h2>
        {renderSeats()}
      </div>
    </div>
  );
}

export default App;
