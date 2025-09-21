require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authController = require("./controllers/authController");
const resumeController = require("./controllers/resumeController");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => res.send("Backend is running!"));

// Auth routes
app.post("/auth/signup", authController.signup);
app.post("/auth/login", authController.login);
app.get("/auth/me", authMiddleware, authController.me);

// Resume routes
app.post("/resume", authMiddleware, resumeController.createResume);
app.get("/resume", authMiddleware, resumeController.getResumes);
app.put("/resume/:id", authMiddleware, resumeController.updateResume);
app.delete("/resume/:id", authMiddleware, resumeController.deleteResume);

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


