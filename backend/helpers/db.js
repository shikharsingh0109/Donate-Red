const mongoose = require('mongoose');
// require("dotenv").config();

const mongoURL = process.env.MONGO_URI || "mongodb+srv://tanishqmiglani2oo:Otaku@cluster0.v2ix7m7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const connectDB = async () =>{
    try {
        await mongoose.connect(mongoURL, { serverSelectionTimeoutMS: 5000 });
        console.log("db-/");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
    }
};

// connectDB()

module.exports = connectDB;