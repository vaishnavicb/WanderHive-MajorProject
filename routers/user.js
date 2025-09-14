const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const router = express.Router({ mergeParams: true });
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/user.js");

// signup code
router
  .route("/signup")
  .get(userController.renderSignupForm) 
  .post(wrapAsync(userController.signUp));


// login code
router
  .route("/login")
  .get(userController.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true, //this will give flash message from taking it from passauth funtn
    }),
    userController.login
  );


// logout code
router.get("/logout", userController.logout);

module.exports = router;
