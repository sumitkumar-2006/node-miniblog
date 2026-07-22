import express from "express";
import mongoose from "mongoose";

export async function connectDB() {
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log("DATABASE CONNECTED SUCCESFULLY");
    }
    catch(error){
        console.log(`ERROR MSG: ${error}`);
    }
}