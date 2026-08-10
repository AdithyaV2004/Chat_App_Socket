import aj from "../lib/arcjet.js";
import { isSpoofedBot} from "@arcjet/inspect";

export const arcjetProtection=async(req, res,  next)=>{
    try{
        const decision=await aj.protect(req)

        if (decision.isDenied()){
            if (decision.reason.isRateLimit()){
                return res.status(429).json({
                    success:false,
                    message:"Rate Limit Exceeded. Please try later"
                });
            }
            else if(decision.reason.isBot()){
                return res.status(403).json({
                        success:false,
                        message:"Bot Access Denied"
                    });
            }else{
                return res.status(403).json({
                        success:false,
                        message:"Access denied by security Policy"
                    });
            }
        }
        if(decision.results.some(isSpoofedBot)){
            return res.status(403).json({
                success:false,
                error:"Spoofing bot detected",
                message:"Malicious bot activity detected.",
            });
        }
        next();

    }catch(err){
        console.log("Arcjet Projection Error:", err);
        next()
    }
}
