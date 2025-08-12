const Aboutme = require("../models/aboutme_schema");

// Read about me
const getAboutme = async (req, res) => {
  try {
    const getAllAboutme = await Aboutme.find({ isDeleted: false });
    if (getAllAboutme.length > 0) {
      res.status(200).json(getAllAboutme);
    } else {
      res.status(404).json({ message: "Your About me is empty..." });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error..." });
  }
};

// Add about me
const addAboutme = async (req, res) => {
  try {
    const getBody = req.body;

    if (!getBody || Object.keys(getBody).length === 0) {
      return res.status(400).json({ message: "There is no body to be added..." });
    }

    if (req.file) {
      getBody.image = req.file.path.replace(/\\/g, "/");
    }

    const addedAboutme = await Aboutme.create(getBody);

    res.status(201).json({ message: "About me was added successfully...", data: addedAboutme });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error..." });
  }
};

// Update about me
const updateAboutme = async (req, res) => {
  try {
    const getId = req.params.id;
    const getBody = req.body;

    if (!getBody || Object.keys(getBody).length === 0) {
      return res.status(400).json({ message: "Nothing in the body to be updated..." });
    }

    if (req.file) {
      getBody.image = req.file.path.replace(/\\/g, "/");
    }

    const updatedAboutme = await Aboutme.findByIdAndUpdate(getId, getBody, { new: true });

    if (!updatedAboutme) {
      return res.status(404).json({ message: `About me with id ${getId} not found.` });
    }

    res.status(200).json({ message: "About me was updated successfully...", data: updatedAboutme });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error..." });
  }
};

// Delete about me (soft delete)
const deleteAboutme = async (req, res) => {
  try {
    const getId = req.params.id;
    const deletedAboutme = await Aboutme.findById(getId);

    if (!deletedAboutme) {
      return res.status(404).json({ message: `About me with id ${getId} not found.` });
    }

    if (deletedAboutme.isDeleted) {
      return res.status(400).json({ message: "This about me entry is already deleted." });
    }

    deletedAboutme.isDeleted = true;
    await deletedAboutme.save();

    res.status(200).json({ message: "About me was deleted successfully..." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error..." });
  }
};

module.exports = { getAboutme, addAboutme, updateAboutme, deleteAboutme };
