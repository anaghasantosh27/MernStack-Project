import express from "express";
import cors from "cors";
import ConnectDB from "./config/db.js";
import adminRouter from "./route/adminRouter.js";

const app = express();
const port = 5000;

app.use(express.json());

app.use(cors());

// Routes
app.use("/admin", adminRouter);

// Connect Database
ConnectDB();

// Start Server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});