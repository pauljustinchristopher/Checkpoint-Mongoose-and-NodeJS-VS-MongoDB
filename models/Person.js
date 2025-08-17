const mongoose = require("mongoose");

// Define Person Schema
const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // required
  age: Number,
  favoriteFoods: [String] // array of strings
});

// Create Person model
module.exports = mongoose.model("Person", personSchema);
