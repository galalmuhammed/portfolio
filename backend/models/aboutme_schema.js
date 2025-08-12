const mongoose = require("mongoose");

const aboutMeSchema = new mongoose.Schema({
  image: {
    // URL or path to the image
    type: String,
    required: [true, "Image URL is required"]
  },
  info: {
    type: String,
    required: [true, "Info is required"]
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

module.exports = mongoose.model("aboutme", aboutMeSchema);
