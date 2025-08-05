require("dotenv").config();
const express = require("express");
const app = express();
const port = 8000;
const mongoose = require("mongoose");
app.use(express.urlencoded({ extended: true }));
const User = require("./models/schema.js");

app.get("/", (req, res) => {
  res.sendFile("./views/home.html", { root: __dirname });
});
app.get("/index.html", (req, res) => {
  res.send("<h2>data was sent successfully!</h2>");
});

mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => {
    app.listen(port, () => {
      console.log(` connected with: http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

app.post("/", (req, res) => {
  const user = new User(req.body);
  user
    .save()
    .then(() => {
      console.log("User saved successfully:", user);
      res.redirect("/index.html" );
    })
    .catch((err) => {
      console.error("Error saving user:", err);
      res.status(500).send("Error saving user");
    });
});
