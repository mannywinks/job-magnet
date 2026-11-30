import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js";

dotenv.config();

const app =express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "JobMagnet API is running"
    });
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Server is healthy"
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();
}
app.listen(PORT, () => {
    console.log(`JobMagnet server tunning on port ${PORT}`);
});

startServer();