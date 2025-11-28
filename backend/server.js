// backend/server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


// Example test route
app.get("/", (req, res) => {
  res.send("Backend connected successfully!");
});

// Signup route (example)
app.post("/signup", (req, res) => {
  console.log("data recive from frontend",req.body); // this will show form data from frontend
  res.json({ success: true, message: "Signup data received!" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
