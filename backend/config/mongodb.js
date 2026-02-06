import mongoose from "mongoose";
import dotenv from "dotenv";



const connectDB=async()=>{

    mongoose.connection.on("connected",()=>{
        console.log("MongoDB connected successfully");
    });


    await mongoose.connect(`${process.env.MONGO_URI}/careConnect`,)
}

export default connectDB;