const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
}); //this key names should be exact same as written above and in small letters cloud_name like this

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "wanderhive",
    allowed_formats: ["jpg", "png","jpeg","avif"],
  },
});

module.exports = {
  cloudinary,
  storage,
};
