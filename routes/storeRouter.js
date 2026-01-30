const express = require("express");
const storeRouter = express.Router();
const storeController = require("../controllers/storeController");

storeRouter.get("/", storeController.getHome);
storeRouter.get("/bookings", storeController.getBookings);
storeRouter.get("/home-list", storeController.getHomeList);
storeRouter.get("/favourites", storeController.getFavouriteList);
storeRouter.get("/homes/:homeId", storeController.getHomeDetails);
storeRouter.post("/favourites", storeController.postAddToFavourite);
storeRouter.post("/delete-favourite/:homeId", storeController.postDeleteHome);

module.exports = storeRouter;