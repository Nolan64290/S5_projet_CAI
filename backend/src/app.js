const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./routes/auth.routes");
app.use("/auth", authRoutes);
app.use("/reports", require("./routes/reports.routes"));

module.exports = app;
