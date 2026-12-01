import { MongoClient } from 'mongodb';
import 'dotenv/config';

const client = new MongoClient(process.env.MONGODB_URI);

let db;

export async function connectDB() {
    try {
        await client.connect();

        db = client.db(process.env.DB_NAME);

        // Test database connection
        await db.command({ ping: 1 });

        console.log('Connected to MongoDB successfully');

        return db;

    } catch (error) {
        console.log('MongoDB connection error:', error);
        throw error;
    }
}

export function getDB() {
    return db;
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}