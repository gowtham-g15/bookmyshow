// In-memory store to replace Redis for development
const store = {
  data: new Map(),
  subscribers: new Set(),
  
  // Simulate Redis-like interface
  async set(key, value) {
    this.data.set(key, JSON.stringify(value));
    return 'OK';
  },
  
  async get(key) {
    const value = this.data.get(key);
    return value ? JSON.parse(value) : null;
  },
  
  async del(key) {
    return this.data.delete(key) ? 1 : 0;
  },
  
  async keys(pattern) {
    const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
    const keys = [];
    for (const key of this.data.keys()) {
      if (regex.test(key)) {
        keys.push(key);
      }
    }
    return keys;
  },
  
  async mget(keys) {
    return Promise.all(keys.map(key => this.get(key)));
  },
  
  async setex(key, seconds, value) {
    await this.set(key, value);
    setTimeout(() => this.del(key), seconds * 1000);
    return 'OK';
  },
  
  // For testing connection
  async ping() {
    return 'PONG';
  },
  
  // For cleanup
  async quit() {
    this.data.clear();
    this.subscribers.clear();
    return 'OK';
  },
  
  // For WebSocket pub/sub simulation
  on() { /* No-op for compatibility */ },
  publish(channel, message) {
    for (const subscriber of this.subscribers) {
      if (subscriber.channel === channel) {
        subscriber.callback(message);
      }
    }
  },
  
  subscribe(channel, callback) {
    const subscriber = { channel, callback };
    this.subscribers.add(subscriber);
    return () => this.subscribers.delete(subscriber);
  }
};

// For compatibility with the existing code
const redis = {
  ...store,
  on: (event, callback) => {
    if (event === 'error') {
      // No-op for error handling in in-memory mode
    }
  },
  quit: store.quit
};

// Helper function to get a value from the store
const get = async (key) => {
  try {
    return await redis.get(key);
  } catch (err) {
    console.error('Store get error:', err);
    return null;
  }
};

// Helper function to set a value in the store
const set = async (key, value, ttl = null) => {
  try {
    if (ttl) {
      await redis.setex(key, ttl, value);
    } else {
      await redis.set(key, value);
    }
    return true;
  } catch (err) {
    console.error('Store set error:', err);
    return false;
  }
};

// Helper function to delete a key from the store
const del = async (key) => {
  try {
    await redis.del(key);
    return true;
  } catch (err) {
    console.error('Store delete error:', err);
    return false;
  }
};

// Helper function to get all keys matching a pattern
const keys = async (pattern) => {
  try {
    return await redis.keys(pattern);
  } catch (err) {
    console.error('Store keys error:', err);
    return [];
  }
};

// Helper function to get all values for keys matching a pattern
const getAll = async (pattern) => {
  try {
    const matchingKeys = await redis.keys(pattern);
    if (matchingKeys.length === 0) return [];
    
    const values = await redis.mget(matchingKeys);
    return values.filter(value => value !== null);
  } catch (err) {
    console.error('Store get all error:', err);
    return [];
  }
};

// Generate a unique key for show data
const getShowKey = (showId) => `show:${showId}`;

// Generate a unique key for seat data
const getSeatKey = (showId, seatId) => `show:${showId}:seat:${seatId}`;

// Get all seats for a show
const getShowSeats = async (showId) => {
  try {
    const seatKeys = await redis.keys(`show:${showId}:seat:*`);
    if (seatKeys.length === 0) {
      return await generateAndSaveSeats(showId);
    }
    
    const seats = {};
    const values = await redis.mget(seatKeys);
    
    values.forEach(value => {
      if (value) {
        seats[value.seatId] = value;
      }
    });
    
    return seats;
  } catch (err) {
    console.error('Error getting show seats:', err);
    return {};
  }
};

// Save a seat
const saveSeat = async (showId, seat) => {
  try {
    const key = getSeatKey(showId, seat.seatId);
    await set(key, seat);
    // Publish update for real-time updates
    redis.publish('seats', JSON.stringify({ showId, seat }));
    return seat;
  } catch (err) {
    console.error('Error saving seat:', err);
    return null;
  }
};

// Get a seat
const getSeat = async (showId, seatId) => {
  try {
    const key = getSeatKey(showId, seatId);
    return await get(key);
  } catch (err) {
    console.error('Error getting seat:', err);
    return null;
  }
};

// Save a show
const saveShow = async (show) => {
  try {
    const key = getShowKey(show.id);
    await set(key, show);
    return show;
  } catch (err) {
    console.error('Error saving show:', err);
    return null;
  }
};

// Get a show
const getShow = async (showId) => {
  try {
    const key = getShowKey(showId);
    return await get(key);
  } catch (err) {
    console.error('Error getting show:', err);
    return null;
  }
};

// Generate seats for a show
const generateAndSaveSeats = async (showId, rows = 5, cols = 6) => {
  const seats = {};
  const rowLetters = ['A', 'B', 'C', 'D', 'E'].slice(0, rows);
  
  for (const row of rowLetters) {
    for (let i = 1; i <= cols; i++) {
      const seatId = `${row}${i}`;
      const seat = {
        seatId,
        status: 'AVAILABLE',
        holdExpiresAt: null,
        bookedAt: null,
        bookedBy: null,
        holdId: null
      };
      await saveSeat(showId, seat);
      seats[seatId] = seat;
    }
  }
  
  return seats;
};

// Export all the functions
module.exports = {
  redis,
  get,
  set,
  del,
  keys,
  getAll,
  getShowKey,
  getSeatKey,
  getShowSeats,
  saveSeat,
  getSeat,
  saveShow,
  getShow,
  generateAndSaveSeats
};
