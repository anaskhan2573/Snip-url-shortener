const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const urlRoutes = require("./routes/url.routes");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/", urlRoutes);

module.exports = app;