import express from "express";
import noteModel from "./models/note.model.js"


const app = express();

app.use(express.json())

app.post("/api/notes",async(req,res)=>{

    const data = req.body;
   await noteModel.create({
        title : data.title,
        description : data.description
    }) 

    res.status(201).json({
        message : "Note is created"
    })

})

app.get("/api/notes",async(req,res)=>{

    const data = await noteModel.find();

    // here find return [] array daata not match with the condition  
    // findONe  it return the data   as object  if not match the it return null
   return  res.status(200).json({
        data : data,
        message : "Notes fetched successfully"
    })
}) 


app.delete ("/api/notes/:id",async(req,res)=>{
    const id = req.params.id;
    await noteModel.findByIdAndDelete({
        _id : id
    })
    res.status(200).json({
        message : "Note deleted successfully"
    }) 
})


app.patch("/api/notes/:id",async(req,res)=>{
    const id = req.params.id;
    const description = req.body.description;
    await noteModel.findByIdAndUpdate({
        _id : id
    }, {
        description : description
    })
    res.status(200).json({
        message : "Note updated successfully"
    }) 
})



export default app;
