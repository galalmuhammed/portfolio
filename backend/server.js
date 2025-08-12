const express = require("express");
const connectToDB = require("./database/db");
const path = require("path");

const landingRouter = require("./routes/landing_route");
const aboutmeRouter = require("./routes/aboutme_route");
const educationRouter = require("./routes/education_route");
const projectsRouter = require("./routes/projects_route");
const contactRoutes = require("./routes/contact_route");
const cors = require("cors");
const app = express();
const PORT = 8000;

// upload
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// DB Connection
connectToDB();

// using cors to let the frontend and backend talk to eachothers on the same port
app.use(cors());

// Middleware
app.use(express.json());

// linking landing path
app.use("/portfolio/landing", landingRouter);
app.use("/portfolio/aboutme", aboutmeRouter);
app.use("/portfolio/education", educationRouter);
app.use("/portfolio/projects", projectsRouter);
app.use("/portfolio/contact", contactRoutes);

app.listen(PORT, "localhost", () => {
  console.log("Server is running on port " + PORT);
});
