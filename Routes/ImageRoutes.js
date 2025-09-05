import { Router } from "express";

const ImageRoute = Router();

ImageRoute.post("/upload", async (req, res) => {
    try {
        const{image} = req.body;
        console.log(image);
        res.json({
            message: "Image uploaded successfully",
        })
    } catch (error) {
        
    }
})




export default ImageRoute;
