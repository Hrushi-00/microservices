 import express from "express";
const app = express();
import cors from "cors";
const PORT = process.env.PORT || 8000;
import dotenv from "dotenv";
dotenv.config();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/" , (req, res) => {
   return res.json({"message": "Auth Microservice is running"});
});

// Importing Routes
import Routes from "./routes/index.js";
app.use(Routes);

app.listen(PORT, () => {
   console.log(`Auth Microservice is running on port ${PORT}`);
});
