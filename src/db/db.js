import mongoose from "mongoose";
import dotenv from 'dotenv'

dotenv.config()

async function connectDB(){
    await mongoose.connect(process.env.DATABASE_STRING)
    
    console.log("DB connected")
}

export default connectDB