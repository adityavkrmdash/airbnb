const Home = require("../models/home");
const Favourite = require("../models/favourite");

exports.getHome = (req, res, next) => {
  Home.find().then((registeredHomes) =>
    res.render("store/home", {
      registeredHomes: registeredHomes,
      pageTitle: "airbnb Home",
    }),
  );
};

exports.getHomeList = (req, res, next) => {
  Home.find().then((registeredHomes) =>
    res.render("store/home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Homes List",
    }),
  );
};

exports.getBookings = (req, res, next) => {
  res.render("store/bookings", {
    pageTitle: "My Bookings",
  });
};

exports.getFavouriteList = (req, res, next) => {
  Favourite.find().populate("homeId")
  .then(favourites => {
    const favouriteHomes = favourites.map(fav => fav.homeId);
    res.render("store/favourite-list", {
      homes: favouriteHomes,
      pageTitle: "My Favourites",
    });
  })
};

exports.postAddToFavourite = (req, res, next) => {
  const homeId = req.body.id;
  Favourite.findOne({ homeId: homeId }).then((existingFavourite) => {
    if (existingFavourite) {
      console.log("Home already in favourites");
    } else {
      const fav = new Favourite({ homeId: homeId });
      fav.save().then((result) => {
        console.log("Home added to favourites");
      });
    }

    res.redirect("/favourites");
  }).catch((error) => {
    console.log("Error while adding to favourites");
    res.redirect("/favourites");
  });
};

exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId).then((home) => {
    if (!home) {
      // If home isn't found, redirect to the main home list route
      return res.redirect("/homes");
    } else {
      // Render the store's home detail view (file: views/store/home-detail.ejs)
      res.render("store/home-detail", {
        home: home,
        pageTitle: "Home Detail",
      });
    }
  });
};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  Favourite.findOneAndDelete({ homeId: homeId })
    .then((result) => {
      console.log("Home deleted");
    })
    .catch((error) => {
      console.log("Error while deleting home");
    })
    .finally(() => {
      res.redirect("/favourites");
    });
};
