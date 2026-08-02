import { resendClient, sender } from "../lib/resend.js"
import { createWelcomeEmailTemplate } from "./emailTemplates.js"

export const sendWelcomEmail=async(email, name, clienURL)=>{
    const {data, error}=await resendClient.emails.send({
        from:`${sender.name}<${sender.email}>`,
        to: email,
        subject:"Welcome To Ameagle!",
        html:createWelcomeEmailTemplate(name, clienURL),
    })
    if(error){
        console.log("Error sending welcome email", error);
        throw new Error("Failed to send Welcome email");
    }

    console.log("Welcome Email sent successfully.", data);
    
}


