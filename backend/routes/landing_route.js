const express = require("express");
const landingController = require("../controllers/landing_controller");

// create express router
const router = express.Router();

router.get("/get", landingController.getLanding);

router.post("/add", landingController.addLanding);

router.put("/update/:id", landingController.updateLanding);

router.delete("/delete/:id", landingController.deleteLanding);

module.exports = router;
