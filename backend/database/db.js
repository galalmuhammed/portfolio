const mongoose = require("mongoose");

const connectToDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/Portfolio");
    console.log("DB connected successfully...");
  } catch (err) {
    console.log("Connection failed " + err);
    process.exit(1);
  }
};

module.exports = connectToDB;
