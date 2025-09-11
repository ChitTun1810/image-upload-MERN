import express from "express"
import cors from "cors"
import morgan from "morgan"
import dotenv from "dotenv"
import mongoose from "mongoose"
import {v2 as cloudinary} from "cloudinary"
import imageRoute from "./Routes/ImageRoutes.js"
import bodyParser from "body-parser"

const app = express();

app.use(bodyParser.json({limit: "50mb"}));
app.use(morgan("dev"))

dotenv.config()

app.use(cors())

mongoose.connect(process.env.DB_URl).then(() =>{
    console.log("DB connected successfully");
}).catch((err) =>{console.log("DB connection error", err);})

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
});

app.get("/",(req,res) =>{
    res.json("working fine")
})

app.use("/api", imageRoute)
app.listen(process.env.PORT,() =>{
    console.log(`serving on port ${process.env.PORT}`);
    
})
