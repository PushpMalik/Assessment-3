import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// DB CONNECT
const MONGO_URI = process.env.MONGO_URI || "mongodb://pushpmalik32_db_user:NVTgiP2PgdtqPqYZ@ac-eccb7lk-shard-00-00.hsdixbo.mongodb.net:27017,ac-eccb7lk-shard-00-01.hsdixbo.mongodb.net:27017,ac-eccb7lk-shard-00-02.hsdixbo.mongodb.net:27017/test?ssl=true&replicaSet=atlas-o2ip22-shard-0&authSource=admin&appName=Cluster0";
const PORT = process.env.PORT || 3000;

mongoose.connect(MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch(err => console.log(err));