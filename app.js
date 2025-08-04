require("dotenv").config();
const express = require("express");
const app = express();
const port = 8005;
const mongoose = require("mongoose");

app.get("/", (req, res) => {
  res.sendFile("./views/home.html", { root: __dirname });
});


mongoose.connect(process.env.DATABASE_URL)
  .then(() => {
    app.listen(port, () => {
  console.log(` connected with: http://localhost:${port}`);
});
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
