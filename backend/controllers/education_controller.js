const Education = require("../models/education_schema");

// Read Education
const getEducation = async (req, res) => {
  try {
    const getAllEducation = await Education.find({ isDeleted: false });
    if (getAllEducation.length > 0) {
      res.status(200).json(getAllEducation);
    } else {
      res.status(404).json({ message: "Your education is empty..." });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error..." });
  }
};

// Add Education
const addEducation = async (req, res) => {
  try {
    const getBody = req.body;
    if (!getBody) {
      res.status(404).json({ message: "There is nothing in the body to add..." });
    }
    const addedEducation = await Education.create(getBody);
    res.status(200).json({ message: "Data added Successfully...", data: addedEducation });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error..." });
  }
};

// Update Education
const updateEducation = async (req, res) => {
  try {
    const getId = req.params.id;
    const getBody = req.body;
    if (!getBody) {
      res.status(404).json({ message: "Body of education is empty..." });
    }
    const updatedEducation = await Education.findByIdAndUpdate(getId, getBody);
    await updatedEducation.save();

    res.status(200).json({ message: "Changed Successfully...", data: updatedEducation });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error..." });
  }
};

// Delete Education
const deleteEducation = async (req, res) => {
  try {
    const getId = req.params.id;
    const deletedEducation = await Education.findById(getId);

    if (deletedEducation.isDeleted === false) {
      deletedEducation.isDeleted = true;
      await deletedEducation.save();
      res.status(200).json({ message: "Product was deleted successfully..." });
    } else {
      res.status(404).json(`Id ${getId} was not found to be deleted...`);
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error..." });
  }
};

module.exports = { getEducation, addEducation, updateEducation, deleteEducation };
