import express from "express";
import cors from "cors";
import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(cors());
app.options("/actions", (req, res) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "POST, GET, OPTIONS, PUT, DELETE");
  res.set("Access-Control-Allow-Headers", "Content-Type");
  res.sendStatus(200);
});
app.use(express.json());
const pool = new Pool({
  
  user: "postgres",
  host: "localhost",
  database: "JobApp",
  password: "", // Enter password
  port: , // ENter thge port
});


// Add a new job action
app.post("/actions", async (req, res) => {
  console.log("Received POST request with data:", req.body); // Debugging output
  const { action, date_of_application, job_title, stage } = req.body;
  
  try {
    const result = await pool.query(
      "INSERT INTO actions (action, date_of_application, job_title, stage) VALUES ($1, $2, $3, $4) RETURNING *",
      [action, date_of_application, job_title, stage]
    );
    console.log("Data inserted successfully:", result.rows[0]); // Debugging output
    res.json(result.rows[0]);
  } catch (error) {
    console.error("Database error:", error);
    res.status(500).send("Server error");
  }
});

// Edit an existing job action
app.put("/actions/updateStage", async (req, res) => {
  const { job_title, action, stage } = req.body;

  console.log("Received update request:", job_title, action, stage); // Debugging

  if (!job_title || !action || !stage) {
    console.log("Validation failed: missing fields"); // Debugging
    return res.status(400).json({ error: "All fields are required!" });
  }

  try {
    const trimmedJobTitle = job_title.trim();
    const trimmedAction = action.trim();

    const result = await pool.query(
      "UPDATE actions SET stage=$1 WHERE job_title=$2 AND action=$3 RETURNING *",
      [stage, trimmedJobTitle, trimmedAction]
    );

    console.log("Query executed, affected rows:", result.rowCount); // Debugging

    if (result.rowCount === 0) {
      console.log("No matching job found"); // Debugging
      return res.status(404).json({ error: "No matching job action found!" });
    }

    console.log("Stage updated successfully:", result.rows[0]); // Debugging
    res.json({ message: "Stage updated successfully!", updated: result.rows[0] });
  } catch (error) {
    console.error("Database error:", error);
    res.status(500).json({ error: "Server error, please try again later" });
  }
});
// Search for job actions
app.get("/actions/search", async (req, res) => {
  const { action } = req.query;

  if (!action) {
    return res.status(400).json({ error: "Action parameter is required!" });
  }

  try {
    const result = await pool.query(
      "SELECT stage FROM actions WHERE action=$1",
      [action.trim()]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "No matching action found!" });
    }

    res.json(result.rows);
  } catch (error) {
    console.error("Database error:", error);
    res.status(500).json({ error: "Server error, please try again later." });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
