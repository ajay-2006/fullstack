const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// connect mongo server
// mongoose.connect("mongodb+srv://ap4886089_db_user:pNR2gM8UtwmOFaww@cluster0.7lngu5m.mongodb.net/?appName=Cluster0")
mongoose.connect("mongodb+srv://ap4886089_db_user:Ajay@123@cluster0.7lngu5m.mongodb.net/?appName=Cluster0")

  .then(() => console.log("MongoDB Connected"));

const Ride = require("./models/Ride");

/* Add Ride */
app.post("/api/rides/add", async (req, res) => {
  const ride = new Ride(req.body);
  await ride.save();
  res.json({ message: "Ride Added" });
});

/* Get All Rides */
app.get("/api/rides/all", async (req, res) => {
  const rides = await Ride.find();
  res.json(rides);
});

/* Dummy Login */
app.post("/api/login", (req, res) => {
  res.json({ success: true, user: req.body.email });
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
