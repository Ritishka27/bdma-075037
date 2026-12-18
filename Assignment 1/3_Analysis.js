// ShopSphere MongoDB - 3. ANALYSIS QUERIES
// Prerequisite: run 1_Dataset.js first. Run 2_Cleaning.js as well if you want the cleaned_orders results.
// Queries below analyse the five operational collections.

// BASIC MONGODB QUERIES
// A. Filter: delivered orders
db.orders.find({status:"Delivered"});

// B. Projection: show only order ID, date and amount
db.orders.find({}, {_id:1, orderDate:1, totalAmount:1});

// C. Sort: highest-value orders first
db.orders.find({}, {_id:1, customerId:1, totalAmount:1}).sort({totalAmount:-1});

// D. Count: number of orders by status
db.orders.countDocuments({status:"Delivered"});
db.orders.aggregate([{$group:{_id:"$status",orderCount:{$sum:1}}},{$sort:{orderCount:-1}}]);

// E. Relationship-aware query: orders with customer names ($lookup)
db.orders.aggregate([
  {$lookup:{from:"customers",localField:"customerId",foreignField:"_id",as:"customer"}},
  {$unwind:"$customer"},
  {$project:{_id:1,orderDate:1,status:1,totalAmount:1,customerName:"$customer.name",customerCity:"$customer.city"}},
  {$sort:{orderDate:1}}
]);

// F. Relationship-aware query: order lines with product details ($unwind + $lookup)
db.orders.aggregate([
  {$unwind:"$items"},
  {$lookup:{from:"products",localField:"items.productId",foreignField:"_id",as:"product"}},
  {$unwind:"$product"},
  {$project:{orderId:"$_id",productName:"$product.name",category:"$product.category",
             quantity:"$items.quantity",unitPrice:"$items.unitPrice"}}
]);

// G. Payment-aware query: order + payment details
db.orders.aggregate([
  {$lookup:{from:"payments",localField:"_id",foreignField:"orderId",as:"payment"}},
  {$unwind:"$payment"},
  {$project:{_id:1,status:1,totalAmount:1,paymentMethod:"$payment.method",
             paymentStatus:"$payment.paymentStatus",paidAmount:"$payment.amount"}}
]);

// H. Inventory query with product names; highlight items at/below reorder level
db.inventory.aggregate([
  {$lookup:{from:"products",localField:"productId",foreignField:"_id",as:"product"}},
  {$unwind:"$product"},
  {$match:{$expr:{$lte:["$quantityOnHand","$reorderLevel"]}}},
  {$project:{productName:"$product.name",quantityOnHand:1,reorderLevel:1,warehouse:1}}
]);

// I. Sales summary by month (cancelled orders excluded)
db.orders.aggregate([
  {$match:{status:{$ne:"Cancelled"}}},
  {$group:{_id:{$dateToString:{format:"%Y-%m",date:"$orderDate"}},orders:{$sum:1},sales:{$sum:"$totalAmount"}}},
  {$sort:{_id:1}}
]);

// J. Top customers by order count
db.orders.aggregate([
  {$group:{_id:"$customerId",orderCount:{$sum:1},orderValue:{$sum:"$totalAmount"}}},
  {$lookup:{from:"customers",localField:"_id",foreignField:"_id",as:"customer"}},
  {$unwind:"$customer"},
  {$project:{customerName:"$customer.name",orderCount:1,orderValue:1}},
  {$sort:{orderCount:-1,orderValue:-1}}
]);

// ADDITIONAL ANALYTICAL QUERIES REQUESTED IN THE PROJECT

// K. Completed orders (Delivered)
db.orders.find(
  {status:"Delivered"},
  {_id:1,customerId:1,orderDate:1,totalAmount:1}
).sort({orderDate:-1});

// L. Order count and sales grouped by status
db.orders.aggregate([
  {$group:{_id:"$status",orderCount:{$sum:1},orderValue:{$sum:"$totalAmount"}}},
  {$sort:{orderCount:-1}}
]);

// M. Top customers by total value of delivered orders (customer relationship)
db.orders.aggregate([
  {$match:{status:"Delivered"}},
  {$group:{_id:"$customerId",orders:{$sum:1},totalSpent:{$sum:"$totalAmount"}}},
  {$lookup:{from:"customers",localField:"_id",foreignField:"_id",as:"customer"}},
  {$unwind:"$customer"},
  {$project:{_id:0,customerId:"$_id",customerName:"$customer.name",orders:1,totalSpent:1}},
  {$sort:{totalSpent:-1}},
  {$limit:5}
]);

// N. Top-selling products by units sold (exclude cancelled orders)
db.orders.aggregate([
  {$match:{status:{$ne:"Cancelled"}}},
  {$unwind:"$items"},
  {$group:{_id:"$items.productId",unitsSold:{$sum:"$items.quantity"},salesValue:{$sum:{$multiply:["$items.quantity","$items.unitPrice"]}}}},
  {$lookup:{from:"products",localField:"_id",foreignField:"_id",as:"product"}},
  {$unwind:"$product"},
  {$project:{_id:0,productId:"$_id",productName:"$product.name",category:"$product.category",unitsSold:1,salesValue:1}},
  {$sort:{unitsSold:-1,salesValue:-1}},
  {$limit:5}
]);

// O. Top-selling product categories by units sold (exclude cancelled orders)
db.orders.aggregate([
  {$match:{status:{$ne:"Cancelled"}}},
  {$unwind:"$items"},
  {$lookup:{from:"products",localField:"items.productId",foreignField:"_id",as:"product"}},
  {$unwind:"$product"},
  {$group:{_id:"$product.category",unitsSold:{$sum:"$items.quantity"},salesValue:{$sum:{$multiply:["$items.quantity","$items.unitPrice"]}}}},
  {$sort:{unitsSold:-1}}
]);

// P. Orders with payment status, useful for identifying pending collections
db.orders.aggregate([
  {$lookup:{from:"payments",localField:"_id",foreignField:"orderId",as:"payment"}},
  {$unwind:"$payment"},
  {$match:{"payment.paymentStatus":"Pending"}},
  {$project:{_id:1,status:1,totalAmount:1,paymentMethod:"$payment.method",paymentStatus:"$payment.paymentStatus"}}
]);

// Q. Data validation: confirm positive product prices and non-negative inventory.
db.products.find({$or:[{unitPrice:{$lte:0}},{unitPrice:{$type:"string"}}]});
db.inventory.find({$or:[{quantityOnHand:{$lt:0}},{reorderLevel:{$lt:0}}]});

// R. Collection counts for the final operational dataset.
print("customers: " + db.customers.countDocuments());
print("products: " + db.products.countDocuments());
print("orders: " + db.orders.countDocuments());
print("payments: " + db.payments.countDocuments());
print("inventory: " + db.inventory.countDocuments());
