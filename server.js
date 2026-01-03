import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/user.js";

const app = express();

// Middleware to parse JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mount user routes
app.use("/api", userRouter);

// Connect to MongoDB
mongoose
  .connect(
    "mongodb+srv://sanjayaagri2003_db_user:sanjayaagri2003_db_user@cluster0.lzrjhsh.mongodb.net/",
    { dbName: "MERNRECIPIE" }
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

const port = 4000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
