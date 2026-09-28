// const express = require("express");
import express from "express";
const app = express();
import { connectDB } from "./config/database.js";
import contactRoutes from "./routes/contacts.routes.js";

const PORT = process.env.PORT

//Database Connection
connectDB();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

//Routes
app.use("/", contactRoutes);

app.listen(PORT, () => {
  console.log(`Successfully Connected on port ${PORT}`);
});
