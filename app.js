require("dotenv").config();
const express = require("express");
const app = express();
const port = 8000;
const mongoose = require("mongoose");
app.use(express.urlencoded({ extended: true }));
const User = require("./models/schema.js");
app.set("view engine", "ejs");
app.use(express.static("public"));


app.get("/", (req, res) => {
  User.find()
    .then((users) => {
      res.render("home", { title: "User Registration", users: users});
    })
    .catch((err) => {
      console.error("Error retrieving users:", err);
      res.status(500).send("Internal server error");
    });
});
app.get("/index.html", (req, res) => {
  res.send("<h2>data was sent successfully!</h2>");
});

mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => {
    app.listen(port, () => {
      console.log(` connected with data basae on : http://localhost:${port}`);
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
      res.redirect("/index.html");
    })
    .catch((err) => {
      if (err.code === 11000) {
        // Handle duplicate key error
        console.error("Duplicate key error:", err);
        // Extract the field that caused the duplication error
        const duplicatedField = Object.keys(err.keyPattern)[0];
        res.status(400).send(`Error: ${duplicatedField} already exists.`);
      } else {
        console.error("Error saving user:", err);
        res.status(500).send("Internal server error");
      }
    });
});
