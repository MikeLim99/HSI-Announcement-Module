import Mongoose from "mongoose";
import dotenv from 'dotenv';
import dns from 'dns';

dotenv.config();
dns.setServers(['8.8.8.8', '1.1.1.1'])

const URI = process.env.MONGODB_URI;

export const ConnectDB = async () => {
    try {
        await Mongoose.connect(URI)
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
}