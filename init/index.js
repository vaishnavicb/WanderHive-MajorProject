const mongoose= require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderhive";

main()
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  const dataWithOwner = initData.data.map(obj => ({
    ...obj,
    owner: "68937369561e6236c798f3fc",
          
  }));
  await Listing.insertMany(dataWithOwner);
  console.log("Data was Initialized");
};



initDB();
