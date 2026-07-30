import express from "express";
import {signup} from "../controller/auth.controller.js";
const router=express.Router();

router.post("/signup",signup)

router.get("/login", (req, res)=>{
    res.send("Login EP");
})

router.get("/logout", (req, res)=>{
    res.send("Logout EP");
})

export default router