const mongoose = require('mongoose');
// require("dotenv").config();

<<<<<<< HEAD
const mongoURL = process.env.MONGO_URI || "mongodb+srv://tanishqmiglani2oo:Otaku@cluster0.v2ix7m7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const connectDB = async () =>{
    try {
        await mongoose.connect(mongoURL, { serverSelectionTimeoutMS: 5000 });
        console.log("db-/");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
=======
// const mongoURL = "mongodb://127.0.0.1:27017/BloodInventory";
const mongoURL = "mongodb+srv://tanishqmiglani2oo:Otaku@cluster0.v2ix7m7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const connectDB = async () =>{
    try {
        await mongoose.connect(mongoURL);     
        console.log("db-/");
    } catch (error) {
        console.log(error);
>>>>>>> 7f74a9e42925d675c41c2ec765978437aa95c7bf
    }
};

// connectDB()

module.exports = connectDB;