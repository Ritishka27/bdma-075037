// ShopSphere MongoDB - 2. DATA CLEANING
// Prerequisite: run 1_Dataset.js first in mongosh.
// This creates raw_orders and cleaned_orders staging collections; it does not drop the main database.

// DATA QUALITY DEMONSTRATION
// The rawOrderKey represents the business order key. _id values remain unique,
// because MongoDB enforces uniqueness on _id and cannot store duplicate _id values.
db.raw_orders.drop();
db.cleaned_orders.drop();

db.raw_orders.insertMany([
  {_id:"RAW001A",rawOrderKey:"DUP-01",customerId:"C001",orderDate:"2026-01-05",status:" delivered ",quantity:"2",productId:"P001",amount:"4998"},
  {_id:"RAW001B",rawOrderKey:"DUP-01",customerId:"C001",orderDate:"2026-01-05",status:" delivered ",quantity:"2",productId:"P001",amount:"4998"},
  {_id:"RAW002",rawOrderKey:"MISS-02",customerId:"C002",orderDate:"2026-01-18",status:"Shipped",quantity:null,productId:"P002",amount:"4999"},
  {_id:"RAW003",rawOrderKey:"BAD-03",customerId:"C999",orderDate:"not-a-date",status:"DELIVERD",quantity:-1,productId:"P999",amount:-50}
]);

// Initial profiling: raw count, duplicate business keys, missing values and types.
db.raw_orders.countDocuments(); // 4
db.raw_orders.aggregate([
  {$group:{_id:"$rawOrderKey",rows:{$sum:1}}},
  {$match:{rows:{$gt:1}}}
]); // DUP-01 occurs twice
db.raw_orders.find({$or:[{quantity:null},{quantity:{$exists:false}},{amount:null},{amount:{$exists:false}}]});
db.raw_orders.aggregate([
  {$project:{quantityType:{$type:"$quantity"},amountType:{$type:"$amount"},dateType:{$type:"$orderDate"}}}
]);

// Clean in stages:
// 1) Retain one row per rawOrderKey.
// 2) Check customer/product references and allowed status spelling.
// 3) Parse date and convert numeric strings.
// 4) Trim/lowercase status.
// 5) Reject missing, invalid, or negative quantity/amount values.
// 6) Merge valid rows into cleaned_orders.
db.raw_orders.aggregate([
  {$sort:{_id:1}},
  {$group:{_id:"$rawOrderKey",doc:{$first:"$$ROOT"}}},
  {$replaceRoot:{newRoot:"$doc"}},
  {$match:{
    customerId:{$in:["C001","C002","C003","C004","C005","C006","C007","C008","C009","C010","C011","C012"]},
    productId:{$in:["P001","P002","P003","P004","P005","P006","P007","P008","P009","P010","P011","P012"]},
    status:{$in:[" delivered ","Delivered","Shipped","Processing","Cancelled","Placed"]},
    orderDate:{$regex:/^\\d{4}-\\d{2}-\\d{2}$/}
  }},
  {$set:{
    orderDate:{$dateFromString:{dateString:"$orderDate",onError:null,onNull:null}},
    status:{$trim:{input:{$toLower:"$status"}}},
    quantity:{$convert:{input:"$quantity",to:"int",onError:null,onNull:null}},
    amount:{$convert:{input:"$amount",to:"double",onError:null,onNull:null}}
  }},
  {$match:{orderDate:{$type:"date"},quantity:{$gt:0},amount:{$gte:0}}},
  {$project:{_id:0,rawOrderKey:1,customerId:1,productId:1,orderDate:1,status:1,quantity:1,amount:1}},
  {$merge:{into:"cleaned_orders",whenMatched:"replace",whenNotMatched:"insert"}}
]);

// Referential-integrity validation for the five operational collections.
db.orders.aggregate([
  {$lookup:{from:"customers",localField:"customerId",foreignField:"_id",as:"customer"}},
  {$match:{customer:{$eq:[]}}},
  {$count:"ordersWithBrokenCustomerReference"}
]);
db.orders.aggregate([
  {$unwind:"$items"},
  {$lookup:{from:"products",localField:"items.productId",foreignField:"_id",as:"product"}},
  {$match:{product:{$eq:[]}}},
  {$count:"orderLinesWithBrokenProductReference"}
]);
db.payments.aggregate([
  {$lookup:{from:"orders",localField:"orderId",foreignField:"_id",as:"order"}},
  {$match:{order:{$eq:[]}}},
  {$count:"paymentsWithBrokenOrderReference"}
]);
db.inventory.aggregate([
  {$lookup:{from:"products",localField:"productId",foreignField:"_id",as:"product"}},
  {$match:{product:{$eq:[]}}},
  {$count:"inventoryRowsWithBrokenProductReference"}
]);

// AFTER-cleaning counts: 4 raw rows -> 3 unique business keys -> 1 valid row.
db.raw_orders.countDocuments();     // 4
db.cleaned_orders.countDocuments();  // 1
db.cleaned_orders.find();

// Validation/count checks
db.customers.countDocuments(); // expected 12
db.products.countDocuments();  // expected 12
db.orders.countDocuments();    // expected 15
db.payments.countDocuments();  // expected 15
db.inventory.countDocuments();// expected 12
db.raw_orders.countDocuments();// expected 3
db.cleaned_orders.find();       // expected 1 cleaned row


