const express = require("express");
const app = express();
const newMessageRouter = require("./routes/newMessageRouter");
const indexRouter = require("./routes/indexRouter");
const path = require("node:path");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.use("/new", newMessageRouter)
app.use("/", indexRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Mini message board - listening on port ${PORT}!`);
});
