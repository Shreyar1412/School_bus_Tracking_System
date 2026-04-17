const mongoose = require("mongoose");

async function connect(uri) {
  if (!uri) {
    console.log("No MONGO_URI provided – skipping database connect");
    return;
  }

  await mongoose.connect(uri);

  console.log("MongoDB connected!");
}

module.exports = { connect };
