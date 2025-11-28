import express from "express";
import mongoose from "mongoose";
import UserRouter from "./routes/user.route.js";


import dotenv from "dotenv"
dotenv.config();
const app = express();    //express version itself has bady-parser so more need
mongoose.connect("mongodb://localhost:27017/jwtdb")
.then(result=>{
    app.use(express.json());
app.use(express.urlencoded({ extended: true }));
    app.use("/user",UserRouter);
    app.listen(process.env.PORT,()=>{
        console.log("Server Started...");
    });
}).catch(err=>{
    console.log("Database connection failed..");  
});
