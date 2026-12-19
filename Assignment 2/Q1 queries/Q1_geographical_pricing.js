// QUESTION 1
// How does advertised Airbnb pricing vary geographically across Athens,
// and which neighbourhoods have the highest typical listing prices?
// Collection: listings | Database: AthensAirbnb
// Uses neighbourhood_en from listings_clean_translated.csv.

use("AthensAirbnb");

// Q1-A: Median and mean advertised price by neighbourhood.
db.listings.aggregate([
  { $match: {
      price: { $type: "number", $gt: 0 },
      neighbourhood_en: { $type: "string", $ne: "" }
  }},
  { $group: {
      _id: "$neighbourhood_en",
      listing_ids: { $addToSet: "$id" },
      median_price: { $median: { input: "$price", method: "approximate" } },
      mean_price: { $avg: "$price" }
  }},
  { $project: {
      _id: 0,
      neighbourhood: "$_id",
      listing_count: { $size: "$listing_ids" },
      median_price: { $round: ["$median_price", 2] },
      mean_price: { $round: ["$mean_price", 2] }
  }},
  { $match: { listing_count: { $gte: 50 } } },
  { $sort: { median_price: -1, listing_count: -1 } },
  { $limit: 10 }
], { allowDiskUse: true });

// Q1-B: Compare advertised prices across room types.
db.listings.aggregate([
  { $match: {
      price: { $type: "number", $gt: 0 },
      room_type: { $type: "string", $ne: "" }
  }},
  { $group: {
      _id: "$room_type",
      listing_ids: { $addToSet: "$id" },
      median_price: { $median: { input: "$price", method: "approximate" } },
      mean_price: { $avg: "$price" }
  }},
  { $project: {
      _id: 0,
      room_type: "$_id",
      listing_count: { $size: "$listing_ids" },
      median_price: { $round: ["$median_price", 2] },
      mean_price: { $round: ["$mean_price", 2] }
  }},
  { $sort: { median_price: -1 } }
], { allowDiskUse: true });
