const mongoose = require("mongoose");

const RideSchema = new mongoose.Schema({
  from: String,
  to: String,
  vehicleType: String,
  seats: Number,
  price: Number,
  user: String
});

module.exports = mongoose.model("Ride", RideSchema);
