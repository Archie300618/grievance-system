const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb+srv://archie:archie123@cluster0.w3d6hmp.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch(err => console.log(err));
app.use("/api", require("./routes/authRoutes"));
app.use("/api", require("./routes/grievanceRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));