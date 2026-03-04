import mongoose from "mongoose";

const DB_URL = 'mongodb://localhost:27017/adminDB';

const ConnectDB = async () => {
    try {
        await mongoose.connect(DB_URL);
        console.log("Connected to MongoDB");
    } catch (err) {
        console.error("Could not connect to MongoDB", err);
        process.exit(1);
    }
};

export default ConnectDB;