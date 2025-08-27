// 
const { Router } = require("express");

const newMessageRouter = Router();

const messages = require("../db");

newMessageRouter.get("/", (req, res) => {
  res.render("form")
});

newMessageRouter.post("/", (req, res) => {
  let author = req.body.name;
  let messageText = req.body.message;
  let content = { 
    text: messageText,
    user: author,
    added: new Date()
  };
  // console.log(content);
  messages.push(content);
  res.redirect('/');
});

module.exports = newMessageRouter;
