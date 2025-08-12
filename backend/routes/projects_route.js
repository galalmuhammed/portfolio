const express = require("express");
const projectController = require("../controllers/projects_controller");

const router = express.Router();

// Get project
router.get("/get", projectController.getProject);

// Add project
router.post("/add", projectController.addProject);

// Updat project
router.put("/update/:id", projectController.updateProject);

// Get project
router.delete("/delete/:id", projectController.deleteProject);

module.exports = router;
