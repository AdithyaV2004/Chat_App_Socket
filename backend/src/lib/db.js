import mongoose from "mongoose"
import dotenv from "dotenv"
import { ENV } from "./env.js";

dotenv.config()
export const connectDB=async()=>{
    try{
        const conn=await mongoose.connect(ENV.MONGO_URI);
        console.log("MONGODB Connected:"+conn.connection.host);
    }catch(error){
        console.error(error);
        process.exit(1);  //1-Fail  0-Success
    }
}