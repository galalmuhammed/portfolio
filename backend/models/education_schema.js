const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema({
  universityName: {
    type: String,
    required: [true, "University name is required..."]
  },

  startingYear: {
    type: Number,
    required: [true, "Starting year is required..."]
  },

  endingYear: {
    type: Number,
    required: [true, "Ending year is required..."]
  },

  major: {
    type: String,
    required: [true, "Major is required..."]
  },

  studying: {
    type: String,
    required: [true, "Studing is required..."]
  },

  createdAt: {
    type: Date,
    default: Date.now
  },

  isDeleted: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Education", educationSchema);
