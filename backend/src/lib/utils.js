import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { ENV } from "./env.js";

dotenv.config()

export const generateToken=(userId, res)=>{
    //create token for user
    const token=jwt.sign({userId}, ENV.JWT_SECRET,{
        expiresIn:"7d"
    })
    res.cookie("jwt", token, {
        maxAge:7*24*60*60*1000,
        httpOnly:true,     //prevent XSS attacks. Only availabe through http. Cross-site scripting
        sameSite:"strict", //CSRF attacks
        secure: ENV.NODE_ENV==="development"?false:true      //http in development or https for production
    });

    return token;
}