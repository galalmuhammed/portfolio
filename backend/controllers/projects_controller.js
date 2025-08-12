const Projects = require("../models/projects_schema");

// Get All Projects
const getProject = async (req, res) => {
  try {
    const getAllProject = await Projects.find({ isDeleted: false });
    if (getAllProject.length > 0) {
      res.status(200).json(getAllProject);
    } else {
      res.status(404).json({ message: "You don't have any projects..." });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error..." });
  }
};

// Add Projects
const addProject = async (req, res) => {
  try {
    const getBody = req.body;
    if (!getBody) {
      res.status(404).json({ message: "You can't add an empty body..." });
    }

    const addedProject = await Projects.create(getBody);
    res.status(200).json({ message: "Added Successfully...", addedProject });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error..." });
  }
};

// Update Projects
const updateProject = async (req, res) => {
  try {
    const getId = req.params.id;
    const getBody = req.body;
    if (!getBody) {
      res.status(404).json({ message: "You can't update an empty body..." });
    } else {
      const updatedProject = await Projects.findByIdAndUpdate(getId, getBody, { new: true });
      if (!updatedProject) {
        res.status(404).json({ message: "You can't update an empty body..." });
      } else {
        res.status(200).json({ message: "Updated Successfully...", data: updatedProject });
      }
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error..." });
  }
};

// Delete Projects
const deleteProject = async (req, res) => {
  try {
    const getId = req.params.id;
    const deletedProject = await Projects.findById(getId);
    if (deletedProject.isDeleted === false) {
      deletedProject.isDeleted = true;
      await deletedProject.save();
      res.status(200).json({ message: "Deleted Successfully...", data: deletedProject });
    } else {
      res.status(404).json({ message: "Project already deleted..." });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error..." });
  }
};

module.exports = { getProject, addProject, updateProject, deleteProject };
