// const express = require("express");
import express from "express";
const app = express();
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import userRoutes from "./routes/userRoute.js";
import webMessageRoutes from "./routes/webMessageRoute.js";
import doctorRoutes from "./routes/doctorRoute.js";
import appointmentRoutes from "./routes/appointmentRoute.js"
import connectDB from "./config/db.js";

dotenv.config();
//database
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan("dev"));

app.use("/user", userRoutes);
app.use("/webMessage", webMessageRoutes);
app.use("/doctor", doctorRoutes);
app.use("/appointment", appointmentRoutes);

app.get("/", (req, res) => {
  res.send("<h1> Node server is running</h1>");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
