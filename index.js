import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import mongoose from "mongoose";
import {v2 as cloudinary} from "cloudinary";
import bodyParser from "body-parser";

import imageRoute from "./src/Routes/ImageRoutes.js"
import swaggerJSDoc from "swagger-jsdoc"
import swaggerUI from "swagger-ui-express"

const CSS_URL = "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui.css"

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

//swagger options
const options ={
    defination:{
        openapi: "3.0.0",
        info:{
            title: "Image Uploader API",
            version: "1.0.0",
            description: "API documentation for Image Uploader API"
        },
        servers:[
            {
                url : "http://localhost:4000",
                description: "Image uploader API server"
            }
        ]
    },
    apis:["src/**/*.js"]
}
const specs = swaggerJSDoc(options)
app.get("/api-docs", swaggerUI.serve, swaggerUI.setup(specs, {customCss: CSS_URL }))

app.get("/",(req,res) =>{
    res.json("working fine")
})

app.use("/api", imageRoute)
app.listen(process.env.PORT,() =>{
    console.log(`serving on port ${process.env.PORT}`);
    
})
