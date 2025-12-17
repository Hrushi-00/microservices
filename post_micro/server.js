import "dotenv/config"; 

import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 8001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  return res.json({ message: "Post Microservice is running" });
});

// Importing Routes
import Routes from "./routes/index.js";
app.use(Routes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
