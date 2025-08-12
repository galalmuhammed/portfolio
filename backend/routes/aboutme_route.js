const express = require("express");
const path = require("path");
const multer = require("multer");
const aboutmeController = require("../controllers/aboutme_controller");

const router = express.Router();

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Routes
router.get("/get", aboutmeController.getAboutme);
router.post("/add", upload.single("image"), aboutmeController.addAboutme);
router.put("/update/:id", upload.single("image"), aboutmeController.updateAboutme);
router.delete("/delete/:id", aboutmeController.deleteAboutme);

module.exports = router;
