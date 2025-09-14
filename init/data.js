const sampleListings = [
  {
    title: "Urban Room with City View",
    description: "Modern room located downtown with amazing skyline views.",
    image: {
      filename: "urban_room_1",
      url: "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 900,
    location: "New York",
    country: "United States",
    category: "Rooms",
    geometry: {
      type: "Point",
      coordinates: [-74.0060, 40.7128], // NYC, NY
    },
  },
  {
    title: "Secluded Island Hut",
    description: "Escape to a private hut on a tropical island, surrounded by crystal-clear waters.",
    image: {
      filename: "island_hut_1",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Maldives",
    country: "Maldives",
    category: "Island",
    geometry: {
      type: "Point",
      coordinates: [73.2207, 3.2028], // Maldives
    },
  },

  {
    title: "Adventure Camping Tent",
    description: "Set up camp in the wilderness with this comfortable tent, perfect for adventurers.",
    image: {
      filename: "camping_tent_1",
      url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 400,
    location: "Yellowstone",
    country: "United States",
    category: "Camping",
    geometry: {
      type: "Point",
      coordinates: [-110.5885, 44.4279], // Yellowstone National Park
    },
  },
  {
    title: "Iconic City Loft",
    description: "Stay in the heart of the city in this stylish loft with great amenities.",
    image: {
      filename: "iconic_city_loft_1",
      url: "https://images.unsplash.com/photo-1468071174046-657d9d351a40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Paris",
    country: "France",
    category: "Iconic Cities",
    geometry: {
      type: "Point",
      coordinates: [2.3522, 48.8566], // Paris, France
    },
  },
  {
    title: "Snowy Mountain Retreat",
    description: "Cozy cabin surrounded by snow-covered peaks, perfect for winter lovers.",
    image: {
      filename: "snowy_mountain_retreat_1",
      url: "https://images.unsplash.com/photo-1486308510493-cb6e33ff6a6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1700,
    location: "Zermatt",
    country: "Switzerland",
    category: "Snowy",
    geometry: {
      type: "Point",
      coordinates: [7.7491, 46.0207], // Zermatt, Switzerland
    },
  },
  {
    title: "Luxury Cruise Cabin",
    description: "Enjoy the high seas in this comfortable cabin on a luxury cruise ship.",
    image: {
      filename: "luxury_cruise_cabin_1",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2200,
    location: "Miami",
    country: "United States",
    category: "Cruise",
    geometry: {
      type: "Point",
      coordinates: [-80.1918, 25.7617], // Miami, FL
    },
  },
  {
    title: "Medieval Castle Stay",
    description: "Step back in time with a stay in this fully restored medieval castle.",
    image: {
      filename: "medieval_castle_1",
      url: "https://images.unsplash.com/photo-1549893070-4aab4aaacb4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2600,
    location: "Prague",
    country: "Czech Republic",
    category: "Castles",
    geometry: {
      type: "Point",
      coordinates: [14.4208, 50.0880], // Prague, Czech Republic
    },
  },
  {
    title: "Trending Urban Studio",
    description: "Stay in this trendy urban studio close to nightlife and shopping.",
    image: {
      filename: "trending_urban_studio_1",
      url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1100,
    location: "Los Angeles",
    country: "United States",
    category: "Trending",
    geometry: {
      type: "Point",
      coordinates: [-118.2437, 34.0522], // Los Angeles, CA
    },
  },
   {
    title: "Cozy Beachfront Cottage",
    description:
      "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    image: {
      filename: "listingimage1",
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "Malibu",
    country: "United States",
    category: "Island",
    geometry: {
      type: "Point",
      coordinates: [-118.7798, 34.0259], // Malibu, CA
    },
  },
  {
    title: "Mountain Cabin Retreat",
    description:
      "A rustic cabin nestled in the mountains, perfect for hiking lovers and nature enthusiasts.",
    image: {
      filename: "listingimage2",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "Aspen",
    country: "United States",
    category: "Mountains",
    geometry: {
      type: "Point",
      coordinates: [-106.8371, 39.1911], // Aspen, CO
    },
  },
  {
    title: "Luxury Pool Villa",
    description:
      "Enjoy a private pool in this modern luxury villa with all amenities included.",
    image: {
      filename: "listingimage3",
      url: "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Los Angeles",
    country: "United States",
    category: "Pools",
    geometry: {
      type: "Point",
      coordinates: [-118.2437, 34.0522], // Los Angeles, CA
    },
  },
  {
    title: "Iconic City Apartment",
    description:
      "Stay in the heart of the city with amazing views and close proximity to landmarks.",
    image: {
      filename: "listingimage4",
      url: "https://images.unsplash.com/photo-1468071174046-657d9d351a40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1300,
    location: "New York",
    country: "United States",
    category: "Iconic Cities",
    geometry: {
      type: "Point",
      coordinates: [-74.006, 40.7128], // New York, NY
    },
  },
  {
    title: "Charming Castle Stay",
    description:
      "Experience history and luxury in a beautiful medieval castle with modern amenities.",
    image: {
      filename: "listingimage5",
      url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Edinburgh",
    country: "United Kingdom",
    category: "Castles",
    geometry: {
      type: "Point",
      coordinates: [-3.1883, 55.9533], // Edinburgh, UK
    },
  },
  {
    title: "Camping in the Forest",
    description:
      "Enjoy a peaceful camping experience surrounded by nature and fresh air.",
    image: {
      filename: "listingimage6",
      url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 300,
    location: "Yosemite",
    country: "United States",
    category: "Camping",
    geometry: {
      type: "Point",
      coordinates: [-119.5383, 37.8651], // Yosemite, CA
    },
  },
  {
    title: "Snowy Mountain Lodge",
    description:
      "Warm up in this cozy lodge after a day on the snowy slopes.",
    image: {
      filename: "listingimage7",
      url: "https://images.unsplash.com/photo-1519821172141-bba2f14bda62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1400,
    location: "Aspen",
    country: "United States",
    category: "Snowy",
    geometry: {
      type: "Point",
      coordinates: [-106.8371, 39.1911], // Aspen, CO
    },
  },
  {
    title: "Cruise Ship Suite",
    description:
      "Luxury suite on a cruise ship with ocean views and excellent service.",
    image: {
      filename: "listingimage8",
      url: "https://images.unsplash.com/photo-1549924231-f129b911e442?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 3500,
    location: "Miami",
    country: "United States",
    category: "Cruise",
    geometry: {
      type: "Point",
      coordinates: [-80.1918, 25.7617], // Miami, FL
    },
  },
    {
    title: "Luxury Cruise Cabin",
    description: "Enjoy the sea breeze and stunning views from your luxury cruise cabin.",
    image: {
      filename: "cruise1",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Caribbean Sea",
    country: "International Waters",
    category: "Cruise",
    geometry: {
      type: "Point",
      coordinates: [-77.3963, 18.2206],
    },
  },
  {
    title: "Ocean View Cruise Suite",
    description: "Spacious suite with panoramic ocean views and premium amenities.",
    image: {
      filename: "cruise2",
      url: "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 4800,
    location: "Mediterranean Sea",
    country: "International Waters",
    category: "Cruise",
    geometry: {
      type: "Point",
      coordinates: [14.5994, 35.8978],
    },
  },
   {
    title: "Charming Castle Stay",
    description: "Experience history and luxury in a beautiful medieval castle with modern amenities.",
    image: {
      filename: "castle1",
      url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Edinburgh",
    country: "United Kingdom",
    category: "Castles",
    geometry: {
      type: "Point",
      coordinates: [-3.1883, 55.9533],
    },
  },
  {
    title: "Historic Castle with Gardens",
    description: "Beautiful castle with large gardens, perfect for a romantic getaway.",
    image: {
      filename: "castle2",
      url: "https://images.unsplash.com/photo-1526779259212-6d6b44f01448?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2800,
    location: "Dublin",
    country: "Ireland",
    category: "Castles",
    geometry: {
      type: "Point",
      coordinates: [-6.2603, 53.3498],
    },
  },
  {
    title: "Private Villa with Pool",
    description: "Luxury villa featuring a private pool and spacious outdoor area.",
    image: {
      filename: "pools1",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 3200,
    location: "Los Angeles",
    country: "USA",
    category: "Pools",
    geometry: {
      type: "Point",
      coordinates: [-118.2437, 34.0522],
    },
  },
  {
    title: "Resort Poolside Bungalow",
    description: "Enjoy your vacation with direct pool access from this cozy bungalow.",
    image: {
      filename: "pools2",
      url: "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2700,
    location: "Cancun",
    country: "Mexico",
    category: "Pools",
    geometry: {
      type: "Point",
      coordinates: [-86.8515, 21.1619],
    },
  },
  {
    title: "Forest Camping Tent",
    description: "Experience the outdoors with this comfortable camping tent in the forest.",
    image: {
      filename: "camping1",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 300,
    location: "Yosemite",
    country: "USA",
    category: "Camping",
    geometry: {
      type: "Point",
      coordinates: [-119.5383, 37.8651],
    },
  },
  {
    title: "Mountain Camping Spot",
    description: "Camp under the stars with stunning mountain views around you.",
    image: {
      filename: "camping2",
      url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 400,
    location: "Rocky Mountains",
    country: "USA",
    category: "Camping",
    geometry: {
      type: "Point",
      coordinates: [-105.6836, 40.3428],
    },
  },
  {
    title: "Snowy Cabin Retreat",
    description: "Cozy cabin nestled in snowy landscapes, perfect for winter holidays.",
    image: {
      filename: "snowy1",
      url: "https://images.unsplash.com/photo-1486308510493-cf61a92c75a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Zermatt",
    country: "Switzerland",
    category: "Snowy",
    geometry: {
      type: "Point",
      coordinates: [7.7491, 46.0207],
    },
  },
  {
    title: "Ski Lodge Near Slopes",
    description: "Perfect lodge for skiing with easy access to slopes and amenities.",
    image: {
      filename: "snowy2",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2100,
    location: "Aspen",
    country: "USA",
    category: "Snowy",
    geometry: {
      type: "Point",
      coordinates: [-106.8175, 39.1911],
    },
  },
  {
    title: "Tropical Island Bungalow",
    description: "Enjoy paradise in this cozy bungalow right on a tropical island beach.",
    image: {
      filename: "island1",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 3500,
    location: "Bora Bora",
    country: "French Polynesia",
    category: "Island",
    geometry: {
      type: "Point",
      coordinates: [-151.7415, -16.5004],
    },
  },
  {
    title: "Private Island Villa",
    description: "Luxury villa with private beach on a secluded island.",
    image: {
      filename: "island2",
      url: "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 5000,
    location: "Maldives",
    country: "Maldives",
    category: "Island",
    geometry: {
      type: "Point",
      coordinates: [73.2207, 3.2028],
    },
  },
  {
    title: "Modern Loft in Downtown",
    description: "Stay in the heart of the city with all modern amenities at your fingertips.",
    image: {
      filename: "trending1",
      url: "https://images.unsplash.com/photo-1501183638714-5e5c973c49af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "New York",
    country: "USA",
    category: "Trending",
    geometry: {
      type: "Point",
      coordinates: [-74.0060, 40.7128],
    },
  },
  {
    title: "Stylish Apartment Near Beach",
    description: "Relax with ocean views and trendy interiors in this beachfront apartment.",
    image: {
      filename: "trending2",
      url: "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Miami",
    country: "USA",
    category: "Trending",
    geometry: {
      type: "Point",
      coordinates: [-80.1918, 25.7617],
    },
  },

  // --- Rooms ---
  {
    title: "Cozy Private Room in Apartment",
    description: "Affordable and comfortable private room in a shared apartment.",
    image: {
      filename: "rooms1",
      url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 700,
    location: "San Francisco",
    country: "USA",
    category: "Rooms",
    geometry: {
      type: "Point",
      coordinates: [-122.4194, 37.7749],
    },
  },
  {
    title: "Sunny Room Near Central Park",
    description: "Bright and airy room close to Central Park and local attractions.",
    image: {
      filename: "rooms2",
      url: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 850,
    location: "New York",
    country: "USA",
    category: "Rooms",
    geometry: {
      type: "Point",
      coordinates: [-73.968285, 40.785091],
    },
  },

  // --- Iconic Cities ---
  {
    title: "Chic Flat in Paris",
    description: "Enjoy the charm of Paris from this chic and modern flat in the city center.",
    image: {
      filename: "iconic1",
      url: "https://images.unsplash.com/photo-1544529715-217a8a2075b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2300,
    location: "Paris",
    country: "France",
    category: "Iconic Cities",
    geometry: {
      type: "Point",
      coordinates: [2.3522, 48.8566],
    },
  },
  {
    title: "Luxury Penthouse in Tokyo",
    description: "Experience Tokyo from this luxury penthouse with skyline views.",
    image: {
      filename: "iconic2",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2700,
    location: "Tokyo",
    country: "Japan",
    category: "Iconic Cities",
    geometry: {
      type: "Point",
      coordinates: [139.6917, 35.6895],
    },
  },

  // --- Mountains ---
  {
    title: "Cozy Cabin in the Mountains",
    description: "Escape to a peaceful cabin surrounded by nature and mountain views.",
    image: {
      filename: "mountains1",
      url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Aspen",
    country: "USA",
    category: "Mountains",
    geometry: {
      type: "Point",
      coordinates: [-106.8175, 39.1911],
    },
  },
  {
    title: "Luxury Mountain Lodge",
    description: "Stay in this luxury lodge with stunning panoramic mountain views.",
    image: {
      filename: "mountains2",
      url: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2200,
    location: "Banff",
    country: "Canada",
    category: "Mountains",
    geometry: {
      type: "Point",
      coordinates: [-115.5728, 51.1784],
    },
  },
   {
    title: "Cozy Mountain Cabin",
    description: "A rustic cabin nestled in the mountains, perfect for a peaceful retreat.",
    image: {
      filename: "mountain_cabin_1",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "Aspen",
    country: "United States",
    category: "Mountains",
    geometry: {
      type: "Point",
      coordinates: [-106.8175, 39.1911], // Aspen, CO
    },
  },
  {
    title: "Luxury Pool Villa",
    description: "Enjoy luxury living with a private pool and stunning views.",
    image: {
      filename: "pool_villa_1",
      url: "https://images.unsplash.com/photo-1501117716987-c8e9a0a53c84?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Bali",
    country: "Indonesia",
    category: "Pools",
    geometry: {
      type: "Point",
      coordinates: [115.1889, -8.4095], // Bali, Indonesia
    },
  },

]


module.exports = { data: sampleListings };
