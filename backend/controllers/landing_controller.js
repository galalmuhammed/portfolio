const Landing = require("../models/landing_schema");

// Get landing
const getLanding = async (req, res) => {
  try {
    const getAllLanding = await Landing.find({ isDeleted: false });

    if (!getAllLanding) {
      res.status(404).json({ message: "No landing to be displayed..." });
    } else {
      res.status(200).json(getAllLanding);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Add landing
const addLanding = async (req, res) => {
  try {
    if (!req.body) {
      res.status(404).json({ message: "No landing was found to be added..." });
    } else {
      const newLandingAdded = await Landing.create(req.body);
      res.status(200).json({ message: "Landing was added successfully..." });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Update landing
const updateLanding = async (req, res) => {
  try {
    const getId = req.params.id;
    const getDataFromBody = req.body;
    const updatedLanding = await Landing.findByIdAndUpdate(getId, getDataFromBody, { new: true });
    if (!getDataFromBody) {
      res.status(404).json({ message: "No data in body to be changed..." });
    } else {
      res.status(200).json({ message: "Landing has changed successfully..." });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete landing
const deleteLanding = async (req, res) => {
  try {
    const getId = req.params.id;
    const deletedLanding = await Landing.findById(getId);

    if (deletedLanding.isDeleted === false) {
      deletedLanding.isDeleted = true;
      await deletedLanding.save();
      return res.status(200).json({ message: `Landing has been deleted...` });
    } else {
      res.status(404).json({ message: `Landing with id ${getId} is not found` });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getLanding, addLanding, updateLanding, deleteLanding };
