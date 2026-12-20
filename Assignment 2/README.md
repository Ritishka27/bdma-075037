# Assignment 2 – Athens Airbnb Data Analysis

Roll No: 075037

## Dataset

I used the Athens, Greece Airbnb dataset published by Inside Airbnb.

Source: [https://insideairbnb.com/get-the-data/](https://insideairbnb.com/get-the-data/)

The dataset snapshot used for this assignment is dated 22 September 2026. It contains information about Airbnb listings, calendar availability, advertised prices, guest reviews and neighbourhoods.

The original source files used were:

- `listings.csv`
- `calendar.csv.gz`
- `reviews.csv.gz`
- `neighbourhoods.csv`

The original dataset contains 15,134 listings, 5,523,922 daily calendar records and 986,851 review records.

The listing data contains advertised prices, not confirmed booking prices or revenue. The currency is not explicitly identified in the CSV fields, so no currency symbol is assigned to the reported price values.

## Business Problem 1: Geographical Airbnb Pricing

How does advertised Airbnb pricing vary geographically across Athens, and which neighbourhoods have the highest typical listing prices?

Listings with valid positive numeric prices and non-empty neighbourhood labels are grouped by neighbourhood.

The analysis compares:

- Number of listings
- Median advertised price
- Mean advertised price

A minimum of 50 listings is used for neighbourhood comparisons to avoid drawing conclusions from very small groups.

The median is used as the primary measure of typical price because advertised prices are skewed and some neighbourhoods contain high-price outliers.

A supporting query also compares advertised prices across different room types.

## Business Problem 2: Recent Guest-Review Activity

Which listing segments are associated with the highest recent guest-review activity?

The analysis uses cleaned review records dated from 1 January 2025 to 24 September 2026 and joins them with listing information using the listing ID.

Review activity is compared across room types and neighbourhoods using:

- Total number of review records
- Number of distinct reviewed listings
- Average `number_of_reviews_ltm`
- Monthly review activity

Review counts indicate recorded guest-review activity. They are not equivalent to bookings, occupancy, guest satisfaction or a review rate per booking.

## Database Structure

Database: `AthensAirbnb`

Collections:

- `listings`
- `reviews`
- `calendar_monthly`
- `neighbourhoods`

Each document in the `listings` collection represents one Airbnb listing. The field `id` acts as the unique listing identifier.

Each document in the `reviews` collection represents one guest-review record. The field `listing_id` links a review to the corresponding listing through `listings.id`.

The `calendar_monthly` collection contains listing-month records aggregated from the original daily calendar data.

The `neighbourhoods` collection contains cleaned neighbourhood reference information.

For MongoDB `$lookup` queries to work correctly, `listings.id` and `reviews.listing_id` must have matching BSON data types.

## Data Dictionary

| **Field** | **Data Type** | **Description** |
|---|---|---|
| `id` | Numeric / Source identifier | Unique Airbnb listing identifier |
| `listing_id` | Numeric / Source identifier | Listing identifier used to link reviews to listings |
| `neighbourhood` | String | Cleaned English neighbourhood label |
| `room_type` | String | Airbnb room-type category |
| `price` | Numeric / Null | Advertised listing price; currency not specified in CSV |
| `number_of_reviews_ltm` | Numeric | Number of reviews in the last twelve months |
| `date` | Date / ISO date string | Review date or calendar date |
| `review_records` | Numeric | Aggregated number of review records |
| `reviewed_listings` | Numeric | Number of distinct listings with review records |

## Data Cleaning

The original Inside Airbnb files were prepared using Python before importing the cleaned datasets into MongoDB.

- All 15,134 listing records were retained.
- Numeric listing attributes, including price and review-count fields, were converted to appropriate numeric types wherever possible.
- Listings with missing prices were retained and identified separately.
- 920 listings had missing prices, while 14,214 listings had positive numeric prices.
- The `neighbourhood_group` field was entirely missing and was excluded from the analysis.
- Neighbourhood labels were translated into English while retaining the original neighbourhood labels for reference.
- The translated dataset contains 44 distinct neighbourhood labels.
- The original daily calendar dataset containing 5,523,922 records was aggregated into 196,742 listing-month records.
- Review records were filtered to include dates from 1 January 2025 onwards, producing 347,614 cleaned review records through 24 September 2026.
- Review records with missing listing IDs or dates, orphan listing IDs and duplicate review IDs were excluded from the cleaned review extract.
- Five duplicate review IDs were identified and handled.
- No orphan listing IDs were found in the calendar data.
- Extreme advertised prices were retained because they could represent genuine high-end listings. Median prices were emphasised to reduce the influence of outliers.

The cleaning and preparation process is documented in `02_Cleaning/CLEANING_AND_PREPARATION.md`.

## Steps to Run

1. Download the Athens Airbnb dataset from Inside Airbnb.
2. Prepare the cleaned datasets using the process documented in `02_Cleaning/CLEANING_AND_PREPARATION.md`.
3. Open MongoDB Compass and connect to your MongoDB deployment.
4. Create a database named `AthensAirbnb`.
5. Import the prepared CSV files into separate collections:

   - `listings_clean_translated.csv` into `listings`
   - `reviews_2025_onward.csv` into `reviews`
   - `calendar_monthly.csv` into `calendar_monthly`
   - `neighbourhoods_clean_translated.csv` into `neighbourhoods`

6. Ensure that `listings.id` and `reviews.listing_id` have matching data types.
7. Create the recommended indexes:

```javascript
use("AthensAirbnb");

db.listings.createIndex({ id: 1 }, { unique: true });
db.reviews.createIndex({ listing_id: 1 });
db.reviews.createIndex({ date: 1 });
```

8. Execute the geographical pricing queries from `03_Analysis_Question_1/Q1_geographical_pricing.js`.
9. Execute the recent guest-review activity queries from `04_Analysis_Question_2/Q2_recent_review_activity.js`.
10. Refer to the question-specific notes files for query explanations, interpretation and results.

The MongoDB queries use aggregation stages such as `$match`, `$group`, `$project`, `$sort` and `$lookup`.

The review analysis joins review records to listing information using `listing_id` and `id`.

## Results and Verification

| **Metric** | **Result** |
|---|---:|
| Total listings in prepared dataset | 15,134 |
| Listings with positive numeric prices | 14,214 |
| Listings with missing prices | 920 |
| Original daily calendar records | 5,523,922 |
| Prepared listing-month calendar records | 196,742 |
| Original review records | 986,851 |
| Cleaned review records (January 2025 – September 2026) | 347,614 |
| Distinct translated neighbourhood labels | 44 |

The analysis outputs are provided as CSV files in their respective question folders.

The results were obtained using MongoDB aggregation queries and are documented in the corresponding question notes.

## Findings and Recommendations

### Geographical Airbnb Pricing

Zappeio recorded the highest median advertised price among neighbourhoods with at least 50 listings, at 164.

Acropolis followed with a median of 153, while Kolonaki recorded a median of 145.

Commercial Triangle–Plaka and Koukaki–Makrygianni both recorded median prices of 138 and had comparatively large listing populations.

Kerameikos recorded a mean price substantially higher than its median, suggesting that high-priced listings may be influencing its average.

The results indicate geographical differences in advertised Airbnb prices across Athens. Hosts and market analysts can use neighbourhood-level comparisons to understand local price positioning and benchmark their listings against similar locations.

### Recent Guest-Review Activity

Entire homes and apartments accounted for 334,363 review records across 11,272 distinct reviewed listings.

The average `number_of_reviews_ltm` for this room-type segment was 13.95, compared with 7.15 for private rooms.

Commercial Triangle–Plaka recorded 80,533 review records across 2,438 distinct reviewed listings.

Koukaki–Makrygianni recorded 44,984 review records across 1,156 distinct reviewed listings.

Entire homes and apartments dominate total review volume. Commercial Triangle–Plaka and Koukaki–Makrygianni are also prominent in neighbourhood-level review totals.

Airbnb hosts and market analysts can use these findings to identify listing segments and neighbourhoods with higher recorded guest-review activity. However, review totals are influenced by the number of listings in each segment and do not independently establish better individual listing performance.

## Limitations

- The analysis uses an Inside Airbnb snapshot dated 22 September 2026. Results may change as listings and reviews change.
- Advertised prices are not confirmed transaction prices, booking revenue or host profit.
- The currency is not explicitly specified in the listing CSV.
- 920 listings have missing prices and are excluded from price calculations.
- Neighbourhood comparisons are descriptive and do not measure street-level distance or spatial autocorrelation.
- Mean prices can be influenced by high-priced outliers; therefore, median prices are used as the primary comparison measure.
- Review records are not equivalent to bookings, occupancy, guest satisfaction or review rates per booking.
- September 2026 is a partial month because the review extract runs through 24 September 2026.
- Room-type categories with smaller listing populations, such as hotel rooms and shared rooms, should be interpreted cautiously.
- The listing dataset does not contain the guest-rating fields required to analyse rating dimensions such as cleanliness, location or value.
- MongoDB `$lookup` queries depend on consistent data types for listing identifiers.

## Supporting Files

The assignment package is organised into the following folders:

- `01_Dataset/` – Prepared listings, recent reviews and neighbourhood reference CSV files.
- `02_Cleaning/` – Data cleaning and preparation documentation.
- `03_Analysis_Question_1/` – MongoDB geographical pricing queries, result CSV files and question notes.
- `04_Analysis_Question_2/` – MongoDB recent guest-review activity queries, result CSV files and question notes.
- `README.md` – Project overview, database structure, execution steps, results and limitations.

The question folders contain MongoDB JavaScript query files, CSV outputs and notes explaining the analysis.

Database credentials are not included in the repository.

**Submission Status:** Completed.
