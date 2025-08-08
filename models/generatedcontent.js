const mongoose = require("mongoose");

const GeneratedContentSchema = new mongoose.Schema({
  date: String,
  type: String,
  name: String,
  content: String,
  image: String,
  platform: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("GeneratedContent", GeneratedContentSchema);
