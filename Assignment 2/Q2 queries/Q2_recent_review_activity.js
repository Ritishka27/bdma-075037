// QUESTION 2
// Which listing segments are associated with the highest recent guest-review activity?
// Collections: reviews + listings | Database: AthensAirbnb
// Review period: 2025-01-01 to 2026-09-24 (inclusive).
// Assumes review date is stored as YYYY-MM-DD string and listing IDs have matching BSON types.

use("AthensAirbnb");

// Q2-A: Recent review records and reviewed listings by room type.
db.reviews.aggregate([
  { $match: { date: { $gte: "2025-01-01", $lte: "2026-09-24" } } },
  { $lookup: {
      from: "listings", localField: "listing_id",
      foreignField: "id", as: "listing"
  }},
  { $unwind: "$listing" },
  { $group: {
      _id: "$listing.room_type",
      review_records: { $sum: 1 },
      reviewed_listing_ids: { $addToSet: "$listing.id" },
      mean_reviews_ltm: { $avg: "$listing.number_of_reviews_ltm" }
  }},
  { $project: {
      _id: 0, room_type: "$_id", review_records: 1,
      reviewed_listings: { $size: "$reviewed_listing_ids" },
      mean_reviews_ltm: { $round: ["$mean_reviews_ltm", 2] }
  }},
  { $sort: { review_records: -1 } }
], { allowDiskUse: true });

// Q2-B: Recent review records by neighbourhood.
db.reviews.aggregate([
  { $match: { date: { $gte: "2025-01-01", $lte: "2026-09-24" } } },
  { $lookup: {
      from: "listings", localField: "listing_id",
      foreignField: "id", as: "listing"
  }},
  { $unwind: "$listing" },
  { $match: { "listing.neighbourhood_en": { $type: "string", $ne: "" } } },
  { $group: {
      _id: "$listing.neighbourhood_en",
      review_records: { $sum: 1 },
      reviewed_listing_ids: { $addToSet: "$listing.id" }
  }},
  { $project: {
      _id: 0, neighbourhood: "$_id", review_records: 1,
      reviewed_listings: { $size: "$reviewed_listing_ids" }
  }},
  { $match: { reviewed_listings: { $gte: 50 } } },
  { $sort: { review_records: -1 } },
  { $limit: 15 }
], { allowDiskUse: true });

// Q2-C: Month-by-month review activity.
db.reviews.aggregate([
  { $match: { date: { $gte: "2025-01-01", $lte: "2026-09-24" } } },
  { $group: {
      _id: { $substrBytes: ["$date", 0, 7] },
      review_records: { $sum: 1 },
      reviewed_listing_ids: { $addToSet: "$listing_id" }
  }},
  { $project: {
      _id: 0, month: "$_id", review_records: 1,
      reviewed_listings: { $size: "$reviewed_listing_ids" }
  }},
  { $sort: { month: 1 } }
], { allowDiskUse: true });
