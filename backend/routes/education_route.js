const express = require("express");
const educationController = require("../controllers/education_controller");

const router = express.Router();

// Read Education
router.get("/get", educationController.getEducation);

// Add Education
router.post("/add", educationController.addEducation);

// Update Education
router.put("/update/:id", educationController.updateEducation);

// Delete Education
router.delete("/delete/:id", educationController.deleteEducation);

module.exports = router;
