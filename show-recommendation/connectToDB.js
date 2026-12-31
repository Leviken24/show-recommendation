const { MongoClient } = require("mongodb");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

const uri = process.env.MONGO_URI;

if (!uri) {
  console.error("MONGO_URI must be set. Copy .env.example to .env and fill it in.");
  process.exit(1);
}

const client = new MongoClient(uri);

async function importShows() {
  try {
    await client.connect();

    console.log("Connected to MongoDB!");

    const database = client.db("showRecommendationDB");
    const collection = database.collection("shows");

    const shows = JSON.parse(
      fs.readFileSync("./data/shows.json", "utf8")
    );

    console.log(`Found ${shows.length} shows.`);

    const result = await collection.insertMany(shows);

    console.log(`Successfully inserted ${result.insertedCount} shows.`);
  } catch (error) {
    console.error("Import failed:", error);
  } finally {
    await client.close();
  }
}

importShows();
