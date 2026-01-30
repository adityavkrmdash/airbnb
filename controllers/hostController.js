const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
  res.render("host/edit-home", {
    pageTitle: "Add Home to airbnb",
    editing: false,
  });
};

exports.getHostHome = (req, res, next) => {
  Home.find().then((registeredHomes) =>
    res.render("host/host-home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Homes List",
    }),
  );
};

exports.postAddHome = (req, res, next) => {
  const { houseName, location, pricePerNight, rating, photoUrl } = req.body; //destructuring
  const home = new Home({
    houseName,
    location,
    pricePerNight,
    rating,
    photoUrl,
  });
  home.save();
  res.render("host/home-added", { pageTitle: "Home Added Successfully" });
};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId; //jo variable aa rhe hain
  const editing = req.query.editing == "true"; //jo query parameters aa rhe hain
  Home.findById(homeId).then((home) => {
    if (!home) {
      return res.redirect("/host-home-list");
    } else {
      res.render("host/edit-home", {
        home: home,
        pageTitle: "Edit Home",
        editing: editing,
      });
    }
  });
};

exports.postEditHome = (req, res, next) => {
  const { id, houseName, location, pricePerNight, rating, photoUrl } = req.body; //destructuring
  // create an instance and set id so save() will update existing record
  Home.findById(id).then((home) => {
    home.houseName = houseName;
    home.location = location;
    home.pricePerNight = pricePerNight;
    home.rating = rating;
    home.photoUrl = photoUrl;
    home.save().then(() => {
      console.log("Home updated successfully");
    }).catch((error) => {
      console.log("Error while updating home");
    });
  });
  res.redirect("/host-home-list");
};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findByIdAndDelete(homeId).then((result) => {
    console.log("Home deleted");
    res.redirect("/host-home-list");
  }).catch((error) => {
    console.log("Error while deleting home", error);
    res.redirect("/host-home-list");
  });
};