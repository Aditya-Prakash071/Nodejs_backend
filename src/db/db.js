import mongoose from "mongoose";


const connectDB = async ()=>{
    await mongoose.connect("mongodb+srv://adityaadarsh1416:PT8OzMMYWP530sZy@cluster0.rqsaw.mongodb.net/postpulse")
    console.log("MongoDB is connected");
} 

export default connectDB;