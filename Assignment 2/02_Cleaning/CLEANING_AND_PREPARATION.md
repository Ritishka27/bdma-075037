# Data cleaning and preparation

## Source and prepared files
The package contains prepared Athens Inside Airbnb data for the September 2026 snapshot:

- `listings_clean_translated.csv`: 15,134 listings; numeric attributes parsed and neighbourhood English labels added.
- `reviews_2025_onward.csv`: 347,614 cleaned review records from 2025-01-01 through 2026-09-24.
- `neighbourhoods_clean_translated.csv`: neighbourhood reference with translated labels.
-  reviews.csv was too large to upload , can be located at https://drive.google.com/file/d/1DwO0KxD1ozKeqbfJaYmHLRunlzwivKUm/view?usp=drive_link

## Listing preparation
1. Retained the listing identifier and fields needed for analysis: neighbourhood, room type, advertised price, and review activity fields.
2. Converted numeric attributes (including price, coordinates, review counts and availability) to numeric values.
3. Preserved missing advertised prices and added `price_missing` and `price_nonpositive` flags rather than imputing prices.
4. Kept the original Greek neighbourhood field and added `neighbourhood_en` for readable geographical reporting.
5. `neighbourhood_group` was entirely missing in the source and is not used.
6. Positive numeric prices are used in Question 1. Listings with missing or non-positive prices are excluded from price calculations.

## Review preparation
1. Restricted reviews to dates from 2025-01-01 through 2026-09-24.
2. Removed records with missing listing IDs or dates.
3. Removed duplicate review IDs and review records that could not be linked to a listing.
4. Preserved review text and reviewer fields in the prepared extract; the analysis only counts review records and links them to listing attributes.

## Validation notes
- Listings: 15,134 rows.
- Listings with a positive numeric price: 14,214.
- Listings with missing price: 920.
- Cleaned recent reviews: 347,614 rows.
- `listings.id` is the listing key; `reviews.listing_id` links reviews to listings.
- For MongoDB `$lookup`, ensure both ID fields have the same BSON type (both numeric or both strings).
- Review counts represent recorded guest reviews, not bookings, occupancy, or guest satisfaction.
- The September 2026 review month is partial, ending on September 24.

## MongoDB import note
Import the prepared listing and review CSV files into collections named `listings` and `reviews` in a database named `AthensAirbnb`. The aggregation queries expect numeric listing fields (`id`, `price`, `number_of_reviews_ltm`) and matching types for `listings.id` and `reviews.listing_id`. If using `mongoimport` without typed-column options, convert these fields to numeric values before running the analysis.
