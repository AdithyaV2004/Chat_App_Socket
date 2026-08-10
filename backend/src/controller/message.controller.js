import cloudinary from "../lib/cloudinary.js";
import Message from "../models/Message.js";
import User from "../models/User.js";

export const getAllContacts=async(req, res)=>{
    try{
        const loggedInUserId = req.user._id
        const filteredUsers=await User.find({_id: { $ne: loggedInUserId }}).select("-password")  //Not Equal to

        res.status(200).json({
            success:true,
            filteredUsers
        })
    }catch(err){
        console.log("Error in getAllContacts:", err);
        res.status(500).json({
            success:false,
            message:"Server Error"
        });
    }
}

export const getMessagesByUserId=async(req, res)=>{
    try{
        const myId=req.user._id;
        const {id:userToChatId}=req.params;

        const messages=await Message.find({
            $or: [
                {
                    senderId:myId, receiverId: userToChatId
                },{
                    senderId:userToChatId, receiverId:myId
                }
            ]
        })
        res.status(200).json({
            success:true,
            message:messages
        });
    }catch(err){
        console.log("Error in getMessages controller:", err.message);
        res.status(500).json({
            success:false,
            message:"Internal Sever Error"
        });
    }
}


export const sendMessage=async(req, res)=>{
    try{
        const {text, image}=req.body;
        const {id: receiverId}=req.params;
        const senderId=req.user._id;

        if(!text && !image){
            return res.status(400).json({
                success:false,
                message:"Text or image is required"
            })
        } if (senderId.equals(receiverId)){
            return res.status(400).json({
                success:false,
                message:"Cannto send message"
            })
        } 
        const receiverExists=await User.exists({
            _id:receiverId
        });
        if(!receiverExists){
            return res.status(404).json({
                success:false,
                message:"Receiver doesn't exist"
            });
        }

        let imageUrl;
        if(image){
            const uploadResponse=await cloudinary.uploader.upload(image);
            imageUrl=uploadResponse.secure_url;
        }

        const newMessage=new Message({
            senderId,
            receiverId,
            text,
            image:imageUrl
        });

        await newMessage.save();

        //todo: send message in real-time if user is online - with socket.io

        res.status(201).json({
            success:true,
            message:newMessage
        })
    }catch(err){
        console.log("Error in sendMessage Controller: ", err.message);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }

}

export const getChatPartners=async(req, res)=>{
    try{
        const loggedInUserId = req.user._id;

        //find only my messages 
        const messages=await Message.find({
            $or:[
                {senderId:loggedInUserId}, {receiverId:loggedInUserId}
            ]
        });

        const chatPartnerIds = [...new Set(messages.map((msg)=>msg.senderId.toString()===loggedInUserId.toString() ? msg.receiverId.toString() : msg.senderId.toString()))];

        const chatPartners = await User.find({
            _id: {$in: chatPartnerIds}
        }).select("-password");

        res.status(200).json({
            success:true,
            message:chatPartners
        })
    }catch(err){
        console.log("Error in getChatPartners: ", err.message);
        res.status(500).json({
            err:"Internal Server error"
        });
    }
}