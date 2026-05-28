require("dotenv").config();
const mongoose = require("mongoose");

let connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    await mongoose.connect(mongoUri);
    console.log("Connect to db");
  } catch (error) {
    console.log("Error to connecting DB", error);
  }
};
module.exports = connectDB;
