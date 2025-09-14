const Joi = require("joi");

// note: our collection name is "listings" not listing
module.exports.listingSchema = Joi.object({
  listings: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().required().min(0),
    image: Joi.string().allow("", null),
    category: Joi.string()
      .valid(
        "Trending",
        "Rooms",
        "Iconic Cities",
        "Mountains",
        "Castles",
        "Pools",
        "Camping",
        "Snowy",
        "Island",
        "Cruise"
      )
      .required(),
  }).required(),
});


// note: (""- is for empty & " "-is for space)

module.exports.reviewSchema = Joi.object({
  review:Joi.object({
    rating:Joi.number().required().min(1).max(5),
    comment: Joi.string().required(),
  }).required(),
});