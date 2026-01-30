const express = require("express");
const contactRouter = express.Router();
const path = require("path");
const rootDir = require("../utils/pathUtil");

contactRouter.get("/contact-us", (req, res, next) => {
  res.render("contact-us", {pageTitle : "Contact Us"});
});

contactRouter.post("/contact-us", (req, res, next) => {
  res.render("contact-successfully", {pageTitle : "Contact Successfully"});
});

module.exports = contactRouter;