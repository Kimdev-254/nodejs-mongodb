// db.js
const { MongoClient } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017"; // safer than localhost
const client = new MongoClient(uri);

async function connectDB() {
  try {
    console.log("🔄 Trying to connect to MongoDB...");
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db("testdb");
    const users = db.collection("users");

    console.log("➕ Inserting user...");
    await users.insertOne({ name: "Boniface", role: "Developer" });

    console.log("🔍 Finding user...");
    const result = await users.findOne({ name: "Boniface" });
    console.log("Found user:", result);

    await client.close();
    console.log("🔌 Connection closed");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
}

connectDB();
