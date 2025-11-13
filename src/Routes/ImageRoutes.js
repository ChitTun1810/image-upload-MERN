import { Router } from "express";
import {v2 as cloudinary} from "cloudinary"
import Image from "../../Model/ImageModel.js";

const ImageRoute = Router();

ImageRoute.post("/upload", async (req, res) => {
    try {
        const{image,title} = req.body;
        
       if(!image) {
        return res.status(400).json({message: "Image is required"})
    }
    const result = await cloudinary.uploader.upload_large(image);

    console.log(result);
    await new Image({title, imageUrl: result.secure_url, public_id: result.public_id}).save();
    res.status(200).json({message: "Image uploaded successfully"})
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message})
    }
})
ImageRoute.get("/allImages", async (req, res) =>{
    try {
        const allImages = await Image.find();
        if(!allImages.length) {
            return res.status(404).json({message: "No images found"})
        }
        res.status(200).json({images: allImages})
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message})
    }
})
ImageRoute.put("/image/:id", async (req, res)=>{
    try {
        const id = req.params.id;
        const {newTitle} = req.body ;
        const updateImage = await Image.findByIdAndUpdate(id, {title:newTitle},{new: true})
        if(updateImage === null){
            return res.status(404).json({message:"Image not found"})
        }
        res.status(200).json({message : "Image Title update"})
    } catch (error) {
        res.status(500).json({message : error })
    }
})
ImageRoute.delete("/image/:id", async (req, res)=>{
    try {
        const id = req.params.id;
        const deleteImage = await Image.findByIdAndDelete(req.params.id);
        if(deleteImage === null){
            return res.status(404).json({message:"Image not found"})
        }
        await cloudinary.uploader.destroy(deleteImage.public_id);
        res.status(200).json({message : "Image deleted successfully"})
    } catch (error) {
        res.status(500).json({message : error })
    }
});



export default ImageRoute;
