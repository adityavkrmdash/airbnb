//Core Module
const path = require("path");

//External Module
const express = require("express");
const app = express();

//Local Module
const storeRouter = require("./routes/storeRouter");
const hostRouter = require("./routes/hostRouter");
const contactRouter = require("./routes/contactRouter");
const rootDir = require("./utils/pathUtil");
const homesController = require("./controllers/error");
const { default: mongoose } = require("mongoose");

app.set("view engine", "ejs");
app.set("views", "views");
app.use(express.urlencoded()); //for parsing the incoming request body
app.use(storeRouter);
app.use(hostRouter);
app.use(contactRouter);
app.use(express.static(path.join(rootDir, "public")));
app.use(homesController.getError);

const PORT = 3000;
const DB_PATH =
  "mongodb+srv://root:root69@learning.prrtgvi.mongodb.net/airbnb?appName=Learning";
mongoose
  .connect(DB_PATH)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on address http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });
