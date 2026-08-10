import express from "express";
import path from "path";
import cookieParser from "cookie-parser";

import authRouter from "./routes/auth.route.js"
import messageRouter from "./routes/message.route.js"
import { connectDB } from "./lib/db.js";
import { ENV } from "./lib/env.js";


const app=express();
app.use(express.json());
app.use(cookieParser());

const PORT=ENV.PORT;

app.use("/api/auth", authRouter);

app.use("/api/messages", messageRouter);

app.listen(PORT, ()=>{
    console.log("Server running on port "+PORT);
    connectDB()
})