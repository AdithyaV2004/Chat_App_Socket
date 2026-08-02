import { sendWelcomEmail } from "../emails/emailHandlers.js";
import cloudinary from "../lib/cloudinary.js";
import { ENV } from "../lib/env.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs"

export const signup=async(req, res)=>{
    const {fullName, email, password}=req.body;
    try{
        if(!fullName ||!email ||!password){
            return res.status(401).json({
                success:"false",
                message:"All fields Required"
            })
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" });
        }
        if (password.length<6){
            return res.status(401).json({
                success:"false",
                message:"Password too short"
            })
        }
        const user=await User.findOne({
            email
        })
        if (user){
            return res.status(402).json({
                success:false,
                message:"Email already taken"
            })
        }
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password, salt);

        const newUser=new User({
            fullName,
            email,
            password:hashedPassword
        });
        if (newUser){
            generateToken(newUser._id, res)
            await newUser.save();

            res.status(201).json({
                success:true,
                _id:newUser._id,
                fullName:newUser.fullName,
                email: newUser.email,
                profilePic: newUser.profilePic
            })
            // try{
            //     await sendWelcomEmail(newUser.email, newUser.fullName, ENV.CLIENT_URL)
            // }catch(error){
            //     console.log("Failed to send welcome email", error)
            // }   Need real domain to test.
        }else{
            res.status(401).json({
                success:false,
                message:"Invalid User data"
            })
        }
    }catch(error){
        console.log("Error in signup Controller", error);
        res.status(500).json({
            success:"False",
            message:"Internal Server Message"
        })
    }
}

export const login=async(req, res)=>{
    const {email, password}=req.body
    if (!email || !password){
        return res.status(400).json({
            success:false,
            message:"Email and password are required"
        });
    }
    try{
        const user=await User.findOne({email})
        if (!user){
            return res.status(400).json({
                success:false,
                message:"Invalid Credentials"
            })
        }
        const isPasswordCorrect=await bcrypt.compare(password, user.password)
        if (!isPasswordCorrect){
            return res.status(400).json({
                success:false,
                message:"Invalid Credentials"
            })
        }
        generateToken(user._id, res)

        res.status(200).json({
            success:true,
            _id:user._id,
            fullName:user.fullName,
            email:user.email,
            profilePic:user.profilePic
        });
    }catch(error){
        console.error("Error in login controller:", error);
        res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}

export const logout=(_, res)=>{   //No req required
    res.cookie("jwt", "", {maxAge:0});
    res.status(200).json({
        success:true,
        message:"Logout Successful"
    });
}

export const updateProfile=async(req, res)=>{
    try{
        if(!profilePic){
            res.status(400).json({
                success:false,
                message:"Profile Pic is required"
            })
        };
        const userId=req.user._id

        const uploadResponse = await cloudinary.uploader.upload(profilePic)
        const updatedUser=await User.findByIdAndUpdate(userId, {profilePic: uploadResponse.secure_url}, {new:true}).select("-password")

        res.status(200).json({
            success:true,
            data:updatedUser
        })
    }catch(error){
        console.log("Error in updating Profile:", error);
        res.status(500).json({
            success:true,
            message:"Internal Server Error"
        });
    }

}