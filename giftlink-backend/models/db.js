const { MongoClient } = require('mongodb');

// MongoDB connection string - replace with your actual connection string
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/giftlink';

let client;
let db;

async function connectToDatabase() {
    try {
        if (!client) {
            client = new MongoClient(uri, {
                useNewUrlParser: true,
                useUnifiedTopology: true,
            });
            
            await client.connect();
            console.log('Connected to MongoDB successfully');
            
            db = client.db('giftlink');
        }
        return db;
    } catch (error) {
        console.error('MongoDB connection error:', error);
        throw error;
    }
}

async function closeConnection() {
    try {
        if (client) {
            await client.close();
            console.log('MongoDB connection closed');
        }
    } catch (error) {
        console.error('Error closing MongoDB connection:', error);
        throw error;
    }
}

function getDatabase() {
    if (!db) {
        throw new Error('Database not connected. Call connectToDatabase() first.');
    }
    return db;
}

module.exports = {
    connectToDatabase,
    closeConnection,
    getDatabase
};