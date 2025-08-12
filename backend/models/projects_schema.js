const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  projectImage: {
    type: String,
    required: [true, "Image is required"]
  },
  projectTitle: {
    type: String,
    required: [true, "Title is required"]
  },
  projectDescription: {
    type: String,
    required: [true, "Description is required"]
  },
  technology: {
    type: Object,
    required: [true, "Technologies are required"]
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

module.exports = mongoose.model("Projects", projectSchema);
