const Listing = require("../models/listing.js");
const { cloudinary } = require("../cloudConfig.js");
const getCoordinates = require("../utils/geocode");

module.exports.index = async (req, res) => {
  const { category, q } = req.query;  // q is the search query
  let filter = {};

  if (category) {
    filter.category = new RegExp(`^${category}$`, 'i'); // case-insensitive filter
  }

  if (q) {
    filter.$or = [
     { title: new RegExp(q, "i") },
    { description: new RegExp(q, "i") },
    { location: new RegExp(q, "i") },
    { country: new RegExp(q, "i") },
     { category: new RegExp(q, "i") },
    ];
  }

  // Fetch listings with reviews populated
  const allListings = await Listing.find(filter).populate('reviews');

  // Calculate average rating for each listing
  const listingsWithAvgRating = allListings.map(listing => {
    const ratings = listing.reviews.map(r => r.rating);
    const avgRating = ratings.length
      ? ratings.reduce((a, b) => a + b, 0) / ratings.length
      : 0;
    return {
      ...listing.toObject(),
      avgRating,
    };
  });

  // Pass search query q to keep it in search input
  res.render("listings/index.ejs", { allListings: listingsWithAvgRating, selectedCategory: category, q });
};



module.exports.renderNewForm = (req, res) => {
  res.render("listings/newListing.ejs");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: { path: "author" },
    })
    .populate("owner");
  if (!listing) {
    req.flash("error", "Listing Does not Exists!");
    return res.redirect("/listings"); //dont send this without return
  }
  res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res, next) => {
  let url = req.file.path;
  let filename = req.file.filename;

  const newListing = new Listing(req.body.listings);
  newListing.owner = req.user._id;
  newListing.image = { url, filename };

  // 📍 Get geo-coordinates based on the location the user entered
  const locationQuery = req.body.listings.location.trim().replace(/\s+/g, " ");
  const coordinates = await getCoordinates(locationQuery);

  if (coordinates) {
    newListing.geometry = coordinates; // geometry field in MongoDB
  }

  let savedlisting = await newListing.save();
  console.log(savedlisting);

  req.flash("success", "New Listing Added!");
  res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listings = await Listing.findById(id);
  if (!listings) {
    req.flash("error", "Listing Does not Exists!");
    return res.redirect("/listings"); //dont send this without return
  }
  let originalImage = listings.image.url;
  lowQualityPreview = originalImage.replace("/upload", "/upload/w_200");
  res.render("listings/editListing.ejs", { listings, lowQualityPreview });
};

module.exports.updateListing = async (req, res) => {
  // console.log("Request body:", req.body);

  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  // Update normal fields
  if (req.body.listings) {
    listing.set(req.body.listings);
  }

  // Update coordinates
  if (req.body.listings?.location) {
    const locationQuery = req.body.listings.location
      .trim()
      .replace(/\s+/g, " ");
    const coordinates = await getCoordinates(locationQuery);
    if (coordinates) listing.geometry = coordinates;
  }

  // Update image
  if (req.file) {
    if (listing.image?.filename) {
      await cloudinary.uploader.destroy(listing.image.filename);
    }
    listing.image = { url: req.file.path, filename: req.file.filename };
  }

  await listing.save();
  req.flash("success", "Listing Updated!");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;

  // Find the listing first so we can access the image filename
  let deletedListing = await Listing.findById(id);

  if (!deletedListing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  // Delete the image from Cloudinary
  if (deletedListing.image && deletedListing.image.filename) {
    await cloudinary.uploader.destroy(deletedListing.image.filename);
  }

  // Delete the listing from MongoDB
  await Listing.findByIdAndDelete(id);

  req.flash("success", "Listing Deleted!");
  res.redirect("/listings");
};
