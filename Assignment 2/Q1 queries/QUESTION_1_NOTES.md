# Question 1 – Geographical advertised-price analysis

**Business question:** How does advertised Airbnb pricing vary geographically across Athens, and which neighbourhoods have the highest typical listing prices?

The analysis filters to positive numeric advertised prices and non-empty English neighbourhood labels. It calculates median price, mean price and listing count by neighbourhood, and retains neighbourhoods with at least 50 listings. Median price is the primary comparison measure because advertised prices are right-skewed and means can be influenced by expensive outliers.

The included CSV contains the top 10 neighbourhoods sorted by median advertised price. Zappeio has the highest median (164), followed by Acropolis (153) and Kolonaki (145). Values are in the source dataset's price units; no currency symbol is added because the CSV itself does not explicitly state a currency.
