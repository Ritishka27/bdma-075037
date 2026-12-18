# Assignment 1: MongoDB Basics & Data Preparation

**Roll Number:** 075037  
**Domain:** E-commerce / Online Retail  
**Database:** `shopsphere_mongo`  
**Tools Used:** MongoDB, MongoDB Compass, MongoDB Shell (`mongosh`)

## 1. Project Overview

ShopSphere is a fictional e-commerce business that sells products across categories such as electronics, home appliances, fashion, home, lifestyle, fitness and office supplies.

The project demonstrates how MongoDB can be used to store and organise business information. MongoDB is a NoSQL, document-oriented database. It stores records as BSON documents grouped into collections.

All records used in this project are synthetic and are created for academic purposes.

##  2. Project Objectives

- Understand MongoDB databases, collections and documents.
- Create collections for customers, products, orders, payments and inventory.
- Prepare a structured dataset using fictional business records.
- Understand embedded documents and referenced relationships.
- Perform basic data profiling, cleaning and validation.
- Use MongoDB operations to filter, project, sort, count and combine related data.

## 3. Database Collections

| Collection | Documents | Description |
|---|---:|---|
| `customers` | 12 | One document per customer |
| `products` | 12 | One document per product |
| `orders` | 15 | One document per customer order |
| `payments` | 15 | One document per order payment |
| `inventory` | 12 | One document per product's inventory record |
| **Total main dataset** | **66** | **Five operational collections** |

Two additional collections are used for the cleaning demonstration:

| Collection | Documents after script execution | Description |
|---|---:|---|
| `raw_orders` | 4 | Deliberately imperfect staging records |
| `cleaned_orders` | 1 | Valid record retained after cleaning |

The staging collections are separate from the five main collections and are not included in the 66-document main dataset.

## 4. Relationships

| Parent | Related Collection | Relationship | Linking Field |
|---|---|---|---|
| `customers` | `orders` | One-to-Many | `orders.customerId` |
| `products` | `orders` | Many-to-Many through order items | `orders.items.productId` |
| `orders` | `payments` | One-to-One in this dataset | `payments.orderId` |
| `products` | `inventory` | One-to-One in this dataset | `inventory.productId` |
| `orders` | `items` | One-to-Many | Embedded array `orders.items` |

### Relationship Diagram

Customers and products are stored in separate collections and referenced through their IDs.

Order items are embedded inside each order because they belong directly to a particular order. The `items` array stores the product ID, quantity and unit price.

Unit price is stored inside each order item to preserve the price at the time of purchase, even if the product's current price changes later.

The shipping address is also embedded inside the order. Payments and inventory are stored separately because they are independently maintained business records.

MongoDB does not automatically enforce relational foreign-key constraints. The project uses references and `$lookup` operations to connect and validate related documents.

## 5. Sample Documents

### Customer

```javascript
{
  "_id": "C001",
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "city": "Delhi",
  "state": "Delhi",
  "loyaltyTier": "Gold",
  "active": true
}
```

### Product

```javascript
{
  "_id": "P001",
  "name": "Wireless Earbuds",
  "category": "Electronics",
  "unitPrice": 2499,
  "supplier": "SoundTech",
  "active": true
}
```

### Order

```javascript
{
  "_id": "O1001",
  "customerId": "C001",
  "orderDate": ISODate("2026-01-05T00:00:00Z"),
  "status": "Delivered",
  "items": [
    {
      "productId": "P001",
      "quantity": 2,
      "unitPrice": 2499
    },
    {
      "productId": "P008",
      "quantity": 1,
      "unitPrice": 799
    }
  ],
  "shippingAddress": {
    "city": "Delhi",
    "state": "Delhi",
    "postalCode": "110001"
  },
  "totalAmount": 5797
}
```

### Payment

```javascript
{
  "_id": "PAY001",
  "orderId": "O1001",
  "method": "UPI",
  "paymentStatus": "Paid",
  "amount": 5797,
  "paidAt": ISODate("2026-01-05T00:00:00Z")
}
```

### Inventory

```javascript
{
  "_id": "INV001",
  "productId": "P001",
  "warehouse": "Delhi",
  "quantityOnHand": 25,
  "reorderLevel": 8
}
```

## 6. Data Dictionary

### Customers

| Field | Type | Meaning | Allowed Values / Rules | Null Allowed |
|---|---|---|---|---|
| `_id` | String | Customer identifier | Unique C-prefixed ID | No |
| `name` | String | Customer name | Non-empty text | No |
| `email` | String | Customer email | Unique email address | No |
| `city` | String | Customer city | Non-empty city name | No |
| `state` | String | Customer state | Non-empty state name | No |
| `joinedAt` | Date | Customer registration date | Valid date | No |
| `loyaltyTier` | String | Customer loyalty category | Gold, Silver, Bronze | No |
| `active` | Boolean | Customer account status | `true` or `false` | No |

### Products

| Field | Type | Meaning | Allowed Values / Rules | Null Allowed |
|---|---|---|---|---|
| `_id` | String | Product identifier | Unique P-prefixed ID | No |
| `name` | String | Product name | Non-empty text | No |
| `category` | String | Product category | Defined product category | No |
| `unitPrice` | Number | Product price in INR | Greater than 0 | No |
| `supplier` | String | Supplier name | Non-empty text | No |
| `active` | Boolean | Product availability status | `true` or `false` | No |

### Orders

| Field | Type | Meaning | Allowed Values / Rules | Null Allowed |
|---|---|---|---|---|
| `_id` | String | Order identifier | Unique O-prefixed ID | No |
| `customerId` | String | Customer reference | Existing customer ID | No |
| `orderDate` | Date | Date of order | Valid date in dataset period | No |
| `status` | String | Order status | Delivered, Shipped, Cancelled, Processing, Placed | No |
| `items` | Array | Products included in the order | At least one item | No |
| `items.productId` | String | Product reference | Existing product ID | No |
| `items.quantity` | Integer | Number of units ordered | Greater than 0 | No |
| `items.unitPrice` | Number | Purchase-time unit price in INR | 0 or greater | No |
| `shippingAddress` | Object | Delivery address | City, state and postal code | No |
| `totalAmount` | Number | Total order value in INR | 0 or greater | No |

### Payments

| Field | Type | Meaning | Allowed Values / Rules | Null Allowed |
|---|---|---|---|---|
| `_id` | String | Payment identifier | Unique PAY-prefixed ID | No |
| `orderId` | String | Order reference | Existing order ID; unique in this dataset | No |
| `method` | String | Payment method | UPI, Card, Net Banking, Wallet, COD | No |
| `paymentStatus` | String | Payment status | Paid, Pending, Refunded | No |
| `amount` | Number | Payment amount in INR | 0 or greater | No |
| `paidAt` | Date / Null | Payment date | Valid date when paid; null when pending | Yes |

### Inventory

| Field | Type | Meaning | Allowed Values / Rules | Null Allowed |
|---|---|---|---|---|
| `_id` | String | Inventory record identifier | Unique INV-prefixed ID | No |
| `productId` | String | Product reference | Existing product ID; unique in this dataset | No |
| `warehouse` | String | Warehouse location | Non-empty location | No |
| `quantityOnHand` | Integer | Available stock quantity | 0 or greater | No |
| `reorderLevel` | Integer | Stock level at which replenishment is needed | 0 or greater | No |

## 7. Data Cleaning and Validation

The raw data contains deliberately introduced inconsistencies for educational purposes. These records are inserted into a separate `raw_orders` staging collection and do not alter the five main operational collections.

### Cleaning Report

The following table shows the designed raw-data issues and the expected results after cleaning.

| Check | Before | After | Action |
|---|---:|---:|---|
| Raw staging documents | 4 | 3 unique business records | Removed duplicate business key |
| Duplicate business keys | 1 duplicated key | 0 | Retained one record per `rawOrderKey` |
| Missing quantity | 1 record | 0 in cleaned output | Rejected record with missing required quantity |
| String quantities | 2 records | 0 in cleaned output | Converted valid numeric string; rejected invalid value |
| String amounts | 4 records | 0 in cleaned output | Converted valid numeric strings to numbers |
| Invalid date format | 1 record | 0 in cleaned output | Rejected record with invalid date |
| Inconsistent status | 1 record | 0 in cleaned output | Trimmed and standardised valid status |
| Invalid quantity or amount | 1 record | 0 in cleaned output | Rejected negative values |
| Broken customer reference | 1 record | 0 in cleaned output | Rejected record with unknown customer ID |
| Broken product reference | 1 record | 0 in cleaned output | Rejected record with unknown product ID |
| Valid cleaned records | 0 | 1 | Stored valid record in `cleaned_orders` |

**Note:** Some issues occur in the same raw record, so the issue counts should not be added together to calculate the number of rejected documents.

### Cleaning Actions

- Removed duplicate business records using `rawOrderKey`. MongoDB `_id` values are unique and were not duplicated.
- Converted the valid string quantity `"2"` into numeric `2`.
- Converted valid string amounts into numeric values.
- Converted valid date strings into MongoDB Date values.
- Trimmed and converted the valid status `" delivered "` to `"delivered"`.
- Checked required fields and rejected records with missing values.
- Rejected invalid dates, negative quantities and negative amounts.
- Checked customer and product references against the main collections.
- Stored the valid output in `cleaned_orders`.

The raw staging collection contains 4 documents. After duplicate removal, 3 unique business keys remain. After validation, 1 valid document is retained in `cleaned_orders`.

### Validation of Main Collections

The cleaning script also checks the references between the main collections:

- Orders are checked against customers.
- Order item product IDs are checked against products.
- Payments are checked against orders.
- Inventory records are checked against products.

The analysis script includes additional checks for non-positive product prices and negative inventory quantities or reorder levels. Run the scripts to view the actual validation output in MongoDB Shell.

## 8. MongoDB Queries

The following operations are included in `3_Analysis.js`.

| Query | Operation | Purpose / Result |
|---|---|---|
| Q1 | Filter delivered orders | Displays orders with status `Delivered` |
| Q2 | Projection of order fields | Displays order ID, date and total amount |
| Q3 | Sort orders by total amount | Displays highest-value orders first |
| Q4 | Count delivered orders | Counts orders with status `Delivered` |
| Q5 | Group orders by status | Displays order count and order value by status |
| Q6 | `$lookup` customers | Combines orders with customer names and cities |
| Q7 | `$unwind` and `$lookup` products | Displays order items with product details |
| Q8 | `$lookup` payments | Combines order and payment details |
| Q9 | Inventory lookup | Displays products at or below their reorder level |
| Q10 | Monthly sales aggregation | Groups order count and sales by month, excluding cancelled orders |
| Q11 | Top customers | Ranks customers by total value of delivered orders |
| Q12 | Top-selling products | Ranks products by units sold, excluding cancelled orders |
| Q13 | Top-selling categories | Groups units sold and sales value by product category |
| Q14 | Pending payments | Displays orders with pending payment status |
| Q15 | Data validation | Checks product prices and inventory values |
| Q16 | Collection counts | Displays the document count in each main collection |

## 9. Expected Dataset Summary

| Metric | Expected Value |
|---|---:|
| Customers | 12 |
| Products | 12 |
| Orders | 15 |
| Payments | 15 |
| Inventory records | 12 |
| Total documents in five main collections | 66 |
| Raw staging documents | 4 |
| Unique business records after deduplication | 3 |
| Valid cleaned staging documents | 1 |

The monthly sales query excludes cancelled orders. Its result represents the gross value of non-cancelled orders based on `totalAmount`; it does not deduct refunds or other adjustments. It should not automatically be interpreted as recognised accounting revenue.

## 10. Repository Files

| File | Description |
|---|---|
| `README.md` | Project documentation, database structure, data dictionary, cleaning report and execution instructions |
| `1_Dataset.js` | Creates the database, five main collections, indexes and synthetic dataset |
| `2_Cleaning.js` | Creates raw staging records, performs data cleaning and validates references |
| `3_Analysis.js` | Runs MongoDB queries, aggregations and additional validation checks |

## 11. Execution Instructions

1. Open MongoDB Compass.
2. Connect to a MongoDB deployment.
3. Create a database named `shopsphere_mongo`.
4. Create the following five collections:
   - `customers`
   - `products`
   - `orders`
   - `payments`
   - `inventory`
5. Extract the formatted JSON ZIP folder.
6. Import each Extended JSON file into its corresponding collection using **Add Data → Import JSON** in MongoDB Compass.
7. Open MongoDB Shell (`mongosh`) and connect to the same database.
8. Execute `2_Cleaning.js` to perform data cleaning and validation.
9. Execute `3_Analysis.js` to run the MongoDB queries and business analysis.
10. Use MongoDB Compass to view the collections and verify the imported and cleaned data.

### Important Notes

- The dataset is provided in MongoDB Extended JSON format to preserve BSON data types, including Date values.
- Import each JSON file into its matching collection. Do not import all files into a single collection.
- Do not execute `1_Dataset.js` when using the provided JSON files, as it drops and recreates the database and inserts a separate dataset.
- Execute the cleaning and analysis scripts in the specified order.
- The cleaning script creates and uses the `raw_orders` and `cleaned_orders` staging collections.
- If the collections already contain the imported data, do not repeat the import process, as this may create duplicate records.
- Database credentials and connection strings are not included in the repository.

## 12. Limitations

- The dataset is synthetic and contains 66 documents across five main collections.
- The dataset represents a limited number of customers, products and orders between January and June 2026.
- The project is intended to demonstrate MongoDB fundamentals and basic business analysis, not real-world forecasting.
- MongoDB references are stored as IDs; they are not enforced as relational foreign keys.
- The sample contains one payment record per order and one inventory record per product.
- Discounts, taxes, detailed shipping charges and a full refund-adjustment process are outside the scope of this dataset.

## 13. Conclusion

This assignment demonstrates MongoDB database and collection creation, document insertion, embedded documents, referenced relationships, data cleaning, validation, filtering, projection, sorting, counting and aggregation. It also demonstrates how `$lookup` can be used to combine information across collections and support basic business analysis for ShopSphere.

## 14. Actual Execution Results

The dataset script is designed to create the following main collection counts. Run the scripts in MongoDB Shell to confirm the results in your environment.

| Metric | Expected Result |
|---|---:|
| Customers | 12 |
| Products | 12 |
| Orders | 15 |
| Payments | 15 |
| Inventory | 12 |
| Total documents in main collections | 66 |
| Raw staging documents | 4 |
| Unique business records after duplicate removal | 3 |
| Cleaned staging documents | 1 |

The cleaning script also runs reference checks for orders, customers, products, payments and inventory. The analysis script runs the business queries and data validation checks described above.

**Submission Status:** Project files and documentation prepared. Confirm the actual MongoDB Shell outputs before marking execution as completed.
