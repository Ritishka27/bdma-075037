# Assignment 1: MongoDB Basics & Data Preparation

**Roll Number:** 075037\
**Domain:** E-commerce / Online Retail\
**Database:** `shopsphere_mongo`\
**Tools Used:** MongoDB, MongoDB Compass, MongoDB Shell (`mongosh`)

------------------------------------------------------------------------

## 1. Project Overview

ShopSphere is a fictional online retail business that sells products
across categories such as electronics, home appliances, fashion, home,
lifestyle, fitness and office supplies.

The purpose of this assignment is to demonstrate the basics of MongoDB
and the preparation of a small business dataset. The project uses
MongoDB, a NoSQL document-oriented database, to store and organise
information in flexible BSON documents. Unlike a traditional relational
database that primarily stores data in rows and tables, MongoDB stores
records as documents grouped into collections.

The ShopSphere dataset is entirely synthetic. It contains fictional
customer, product and transaction information and does not use real
customer data.

## 2. Project Objectives

-   Understand the basic concepts of MongoDB, databases, collections and
    documents.
-   Create a database and organise business information into suitable
    collections.
-   Prepare a structured dataset using realistic but fictional records.
-   Identify entities, unique identifiers and relationships between
    collections.
-   Demonstrate embedded documents and references.
-   Perform basic data profiling, cleaning and validation.
-   Check that important fields, data types, values and references are
    consistent.

## 3. Business Description and Data Requirements

ShopSphere requires a simple database structure to maintain information
about its customers, products, orders, payments and inventory.

The database is designed to support the following business information:

-   Customer details and account status.
-   Product details, categories, prices and suppliers.
-   Customer orders, order items, dates and order status.
-   Payment methods, payment status and payment amounts.
-   Product stock levels and reorder thresholds.

Keeping these records organised helps the business maintain consistent
information and understand how its basic operations are structured.

## 4. Database and Collections

The project database is named `shopsphere_mongo`. It contains five main
collections and a separate staging collection used for the data-cleaning
demonstration.

  ------------------------------------------------------------------------
  Collection            Description                    Number of documents
  --------------------- --------------------- ----------------------------
    `customers`           Customer details,                               12
                        location, loyalty     
                        tier and account      
                        status                

    `products`            Product names,                                  12
                        categories, prices,   
                        suppliers and         
                        availability          

    `orders`              Customer orders,                                15
                        order dates, status,  
                        items and shipping    
                        address               

    `payments`            Payment method,                                 15
                        payment status,       
                        amount and payment    
                        date                  

    `inventory`           Product stock by                                12
                        warehouse and reorder 
                        level                 

  **Total main          **Five main                                 **66**
  dataset**             collections**         
  ------------------------------------------------------------------------

The `raw_orders` collection is created separately to demonstrate
data-quality issues. The cleaned output is stored in `cleaned_orders`.
These staging collections are not included in the 66-document count of
the five main collections.

## 5. Entities, Identifiers and Relationships

Each main collection uses MongoDB's `_id` field as its unique document
identifier.

-   **Customers:**      One customer can place multiple orders. The `customerId` field in an order refers to a customer's `_id`.
-   **Products:**       A product can appear in multiple order items. Each order item stores a `productId` that refers to a product's `_id`.
-   **Orders:**         Each order belongs to one customer. In this sample dataset, each order has one corresponding payment record.
-   **Payments:**       The `orderId` field refers to the related order's `id`.
-   **Inventory:**      Each inventory record refers to a product through `productId`. The sample contains one inventory record per product.

MongoDB does not enforce these references as relational foreign-key
constraints. The project stores the related IDs in documents and can
check or combine related information using aggregation operations such
as `$lookup`.

## 6. Embedded Documents and References

The project uses both embedded documents and references.

**Embedded information in `orders`:** - `items[]` stores the products,
quantities and purchase-time unit prices included in an order. -
`shippingAddress` stores the delivery address associated with that
order.

These details are embedded because they belong to a particular order and
are normally read together with it.

**Referenced information:** - `customerId` connects an order to a
customer. - `productId` connects an order item to a product. - `orderId`
connects a payment to an order. - `productId` connects an inventory
record to a product.

Customer and product master details are kept in separate collections
instead of being repeated in every order. Payments and inventory are
also stored separately because they are independently maintained
business records.

## 7. Dataset Preparation

The five main collections contain 66 synthetic records:

-   12 customer records.
-   12 product records.
-   15 order records.
-   15 payment records.
-   12 inventory records.

The data was prepared using the following rules:

-   Customer IDs and product IDs are unique.
-   Every order refers to an existing customer.
-   Each order contains one or two item lines, and each item refers to
    an existing product.
-   Order totals are calculated from the quantities and unit prices of
    the items.
-   Order and payment statuses use defined allowed values.
-   Order dates fall between January and June 2026.
-   Each payment refers to an existing order.
-   Each inventory record refers to an existing product.
-   Prices and payment amounts are non-negative, while ordered
    quantities are positive.
-   Pending payments may have a null `paidAt` date because payment has
    not yet been completed.

The dataset is fictional and is intended for academic demonstration
rather than representing actual ShopSphere business activity.

## 8. Data Dictionary

The data dictionary describes the main fields used in the collections.

  -----------------------------------------------------------------------
  Collection              Important fields        Purpose
  ----------------------- ----------------------- -----------------------
    `customers`             `_id`, `name`, `email`, Identifies customers
                          `city`, `joinedAt`,       and stores their basic
                          `loyaltyTier`, `active`   details.

    `products`              `_id`, `name`,          Stores product
                          `category`,             information and selling
                          `unitPrice`,            prices.
                          `supplier`, `active`    

    `orders`                `_id`, `customerId`,    Stores order details,
                          `orderDate`, `status`,  embedded items and
                          `items`,                delivery information.
                          `shippingAddress`,      
                          `totalAmount`           

    `payments`              `_id`, `orderId`,       Stores payment
                          `method`,               information for orders.
                          `paymentStatus`,        
                          `amount`, `paidAt`      

    `inventory`             `_id`, `productId`,     Tracks stock available
                          `warehouse`,            and the reorder
                          `quantityOnHand`,       threshold.
                          `reorderLevel`          
  -----------------------------------------------------------------------

**Important data types and rules:**

-   Identifiers and references are stored as strings in this dataset.
-   Dates such as `orderDate`, `joinedAt` and `paidAt` use date values.
-   Prices and monetary amounts are numeric values in Indian rupees
    (INR).
-   Quantities and stock levels are whole numbers.
-   `active` is a Boolean field (`true` or `false`).
-   `paidAt` may be null for a payment whose status is Pending.

## 9. Data Cleaning and Validation

A separate `raw_orders` staging collection is used to demonstrate how
imperfect data can be prepared before it is used for analysis. The
intentionally messy records include:

-   Duplicate business order keys.
-   Missing required values, such as quantity.
-   Numeric values stored as strings.
-   Invalid date values.
-   Inconsistent status formatting and spelling.
-   Negative quantity or amount values.
-   Customer and product references that do not exist in the main
    collections.

The cleaning process follows these steps:

1.  **Profile the raw data:** inspect the staging documents and identify
    missing, inconsistent or invalid values.
2.  **Remove duplicate business records:** identify repeated records
    using `rawOrderKey` and retain one record for each key. MongoDB
    `_id` values remain unique.
3.  **Standardise values:** trim and normalise valid status text.
4.  **Convert data types:** convert valid numeric strings to numeric
    values and parse valid date strings into date values.
5.  **Validate required fields and ranges:** reject records with missing
    required fields, invalid dates, non-positive quantities or invalid
    amounts.
6.  **Validate references:** check that customer and product IDs exist
    in the corresponding master collections.
7.  **Store the cleaned result:** write the valid records to
    `cleaned_orders`.

The cleaning demonstration starts with four raw staging documents. After
duplicate removal, three unique business records remain. After
validation, one valid record is retained in `cleaned_orders`.

The main five collections are kept separate from this deliberately messy
staging data. Their generated records follow the dataset rules described
above.

## 10. Software and Tools

-   **MongoDB:** NoSQL document database used to create the database and
    store the collections.
-   **MongoDB Compass:** Graphical interface that can be used to view
    databases, collections and documents.
-   **MongoDB Shell (`mongosh`):** Command-line shell used to execute
    the JavaScript files and MongoDB commands.

## 11. Project Files

The accompanying ZIP contains three JavaScript files:

  -----------------------------------------------------------------------
  File                                Purpose
  ----------------------------------- -----------------------------------
    `1_Dataset.js`                      Creates the `shopsphere_mongo`
                                      database and inserts the five main
                                      collections and their synthetic
                                      records.

    `2_Cleaning.js`                     Creates the staging data, performs
                                      cleaning and validation, and stores
                                      the cleaned result.

    `3_Analysis.js`                     Contains the MongoDB analysis and
                                      query examples for the project.
  -----------------------------------------------------------------------

## 12. Execution Instructions

1.  Install MongoDB Community Server and MongoDB Shell (`mongosh`), or
    connect to an available MongoDB deployment.

2.  Extract the ZIP file containing the JavaScript files.

3.  Open MongoDB Shell and run the files in the following order:

    -   `1_Dataset.js`
    -   `2_Cleaning.js`
    -   `3_Analysis.js`

4.  Each file can be executed using the `load()` command in `mongosh`,
    with the full path to the file. For example:

    ``` javascript
    load("/absolute/path/1_Dataset.js");
    load("/absolute/path/2_Cleaning.js");
    load("/absolute/path/3_Analysis.js");
    ```

5.  MongoDB Compass can then be used to view the `shopsphere_mongo`
    database and its collections.

**Important:** The dataset script drops and recreates the
`shopsphere_mongo` database at the beginning. Running it again will
replace the existing database and its data. Run it only when this is
intended.

------------------------------------------------------------------------

*This README describes the business, database design, dataset
preparation, data dictionary, cleaning and validation process, and
execution setup for Assignment 1. The detailed query and analysis
section is maintained separately in the project report and
`3_Analysis.js`.*
