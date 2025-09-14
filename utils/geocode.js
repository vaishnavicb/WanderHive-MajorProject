// utils/geocode.js
const axios = require("axios");

async function getCoordinates(location) {
  try {
    const response = await axios.get("https://nominatim.openstreetmap.org/search", {
      params: {
        q: location,
        format: "json",
        limit: 1
      },
      headers: {
        "User-Agent": "WanderHiveApp/1.0"
      },
        timeout: 5000 // 5 seconds timeout

    });

console.log("Nominatim response for location:", location, response.data[0]);



    if (response.data.length === 0) {
      return null; // no result found
    }

    const { lat, lon } = response.data[0];
    return {
      type: "Point",
      coordinates: [parseFloat(lon), parseFloat(lat)]
    };
  } catch (error) {
    console.error("Geocoding error:", error);
    return null;
  }
}

module.exports = getCoordinates;
