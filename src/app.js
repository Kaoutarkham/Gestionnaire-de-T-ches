const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/auth.routes.js"));
app.use("/tasks", require("./routes/task.routes.js"));

app.get("/", (req, res) => res.send("Agadir Task Manager API"));

module.exports = app;
