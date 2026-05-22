import mongoose from "mongoose";
import mongodb from "mongodb"

async function connectDB() {

    try {
       await mongoose.connect(process.env.DB_URI)
        console.log("Database Connected to MongoDB")

    } catch (error) {
        console.log("Database conenction error");
    }   
}

export default connectDB