const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage })  //initilize the multer, dest=destination

router
  .route("/")
  .get(wrapAsync(listingController.index)) //Index route
  .post(
    isLoggedIn,
    validateListing,
    upload.single('listings[image]'),
    wrapAsync(listingController.createListing)
  ); //To Create New listing form


//New-listing route
router.get("/new", isLoggedIn, listingController.renderNewForm);


router
  .route("/:id")
  .get(wrapAsync(listingController.showListing)) //Show route
  .put(
    isLoggedIn,
    isOwner,
    upload.single('listings[image]'),
    validateListing,
    wrapAsync(listingController.updateListing)
  ) //Update listing Route
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing)); //Delete listing route

  
//Edit Listing Route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);

module.exports = router;
