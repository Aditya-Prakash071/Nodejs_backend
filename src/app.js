import express from "express";
import multer from "multer";
import uploadFile from "./services/storage.service.js";
import postModel from "./models/post.models.js";
import cors from "cors";

const app = express();

app.use(express.json())
app.use(cors())

const upload = multer({storage : multer.memoryStorage()})

app.post("/create-post",upload.single("image"),async(req,res)=>{
    const result =  await uploadFile(req.file)
    const post = await postModel.create({
        image  : result.url,
        caption : req.body.caption
    })
    return  res.status(201).json({
        message : "Post created successfully",
        post : post 
    })
})

app.get("/posts",async(req,res)=>{
    const posts = await postModel.find()

    return res.status(200).json({
        message : "Posts fetched successfully",
        posts : posts
    })
})


export default app;
