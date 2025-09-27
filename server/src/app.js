const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");
const cors = require("cors");

require("dotenv").config();
require("./config/mongooseConnection");

const ownerAuthRoute = require("./routes/ownerAuthRoute");
const ownerProductRoute = require("./routes/ownerProductRoute");
const userRoute = require("./routes/userRoute");

const app = express();



app.use(cors({
  origin: "http://localhost:5173",  // your React app URL
  credentials: true                 // allow cookies (JWT tokens in cookies)
}));


// Middleware
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder
app.use("/images", express.static(path.join(__dirname, "public/images/upload")));

// Test route
app.get("/", (req, res) => {
  res.send("Hello Ahsan");
});

// Routes
app.use("/owner", ownerAuthRoute);       // /owner/create, /owner/
app.use("/owner", ownerProductRoute);    // /owner/product/...
app.use("/users", userRoute);            // /users/register, /users/login, /users/product

module.exports = app;
