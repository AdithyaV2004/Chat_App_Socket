import express from "express";
import dotenv from "dotenv"
import authRouter from "./routes/auth.route.js"
import messageRouter from "./routes/message.route.js"

dotenv.config();

const app=express();

const PORT=process.env.PORT;

app.use("/api/auth", authRouter);

app.use("/api/message", messageRouter);

app.listen(PORT, ()=>{
    console.log("Server running on port "+PORT)
})