const mongoose = require("mongoose");

const landingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"]
  },

  title: {
    type: String,
    required: [true, "Title is required"]
  },

  tagline: {
    type: String,
    required: [true, "Tagline is required"]
  },

  isDeleted: {
    type: Boolean,
    default: false
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Landing", landingSchema);
