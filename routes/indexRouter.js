// routes/indexRouter.js
const { Router } = require("express");

const indexRouter = Router();

const messages = require("../db");

indexRouter.get("/", (req, res) => {
  res.render("index", { title: "Mini message board", messages: messages});
  // res.send("Default index page");
});

module.exports = indexRouter;
