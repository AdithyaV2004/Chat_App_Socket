import express from "express";

const router=express.Router();

router.get("/signup",(req, res)=>{
    res.send("Signup EP");
})

router.get("/login", (req, res)=>{
    res.send("Login EP");
})

router.get("/logout", (req, res)=>{
    res.send("Logout EP");
})

export default router