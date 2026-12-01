require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const noteRoutes = require("./routes/noteRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

// Basic routes
app.get("/", (req, res) => {
  res.send("Welcome to the MyNotes server. The API is running.");
});

app.get("/about", (req, res) => {
  res.send(
    "MyNotes is an Online Notes Management System built with the MERN stack " +
      "(MongoDB, Express.js, React.js, Node.js) to help students manage their study notes."
  );
});

app.get("/api", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "MyNotes API is running",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// Notes REST API
app.use("/api/notes", noteRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});
