import pool from "./config/db.js";
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "StackIt API Running",
  });
});

const PORT = 5000;

async function testDatabase() {
  try {
    const connection = await pool.getConnection();
    console.log("✅ MySQL Connected Successfully");
    connection.release();
  } catch (error) {
    console.error("❌ Database Connection Failed:", error.message);
  }
}

testDatabase();

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

