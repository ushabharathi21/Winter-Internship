const path = require("node:path");
const mongoose = require("mongoose");

require("dotenv").config({ path: path.join(__dirname, ".env") });

async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error("MONGO_URI is not set in backend/.env");
  }

  await mongoose.connect(uri);
  console.log("MongoDB connected successfully");
}

module.exports = connectDB;

if (require.main === module) {
  connectDB().catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exitCode = 1;
  });
}
