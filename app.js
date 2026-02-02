const express = require("express");
const uploadRoutes = require("./routes/upload.routes");

const app = express();

app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api", uploadRoutes);

module.exports = app;
