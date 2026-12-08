const mongoose = require('mongoose');
const seedData = require('../seedData');

// Cache the connection across invocations so serverless functions
// (Vercel) reuse it instead of reconnecting on every request.
let connectionPromise = null;

const shouldSeed = () =>
  process.env.NODE_ENV === 'development' || process.env.SEED_ON_START === 'true';

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;

  if (!connectionPromise) {
    const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
    if (!uri) throw new Error('MONGO_URI is not set');

    connectionPromise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 10000 })
      .then(async (conn) => {
        console.log('MongoDB connected');
        if (shouldSeed()) {
          await seedData();
          console.log('Seed completed');
        }
        return conn;
      })
      .catch((err) => {
        connectionPromise = null;
        throw err;
      });
  }

  return connectionPromise;
};

module.exports = connectDB;
