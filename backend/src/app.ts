import express from "express";
import cors from "cors";
import { connectDB } from "./config/db";
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

//connect to database
connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

export default app;
