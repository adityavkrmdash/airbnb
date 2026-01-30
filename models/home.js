
const {ObjectId} = require('mongodb');
const mongoose = require('mongoose');
const Favourite = require('./favourite');

  // constructor(houseName, location, pricePerNight, rating, photoUrl, _id) {
  //   this.houseName = houseName;
  //   this.location = location;
  //   this.pricePerNight = pricePerNight;
  //   this.rating = rating;
  //   this.photoUrl = photoUrl;
  //   if(_id) {
  //     this._id = _id;
  //   }

const homeSchema = new mongoose.Schema({
  houseName: { type: String, required: true },
  location: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
  rating: { type: Number, required: true },
  photoUrl: String,
});

//prehook
homeSchema.pre('findOneAndDelete', async function(next){
  const homeId = this.getQuery().homeId;
  await Favourite.deleteOne({ homeId: homeId });
})

module.exports = mongoose.model('Home', homeSchema); //model bana do home aur homeSchema ko use kro 
