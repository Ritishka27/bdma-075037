// ShopSphere MongoDB - 1. DATASET SETUP
// Run this first in mongosh. Creates the database and inserts all 66 operational documents.
// WARNING: db.dropDatabase() replaces any existing shopsphere_mongo database.

// ShopSphere MongoDB Mini Project
// Run the complete file in mongosh: load('/absolute/path/ShopSphere_MongoDB_Project.js').
// All records are synthetic and created for academic demonstration.
// Database: shopsphere_mongo
// Collections: customers (12), products (12), orders (15), payments (15), inventory (12)

use("shopsphere_mongo");
db.dropDatabase(); // Makes the script repeatable. Do not run on a database containing real data.

db.createCollection("customers");
db.createCollection("products");
db.createCollection("orders");
db.createCollection("payments");
db.createCollection("inventory");

// 1. MASTER DATA: CUSTOMERS (12 documents)
db.customers.insertMany([
  {_id:"C001", name:"Aarav Sharma", email:"aarav@example.com", city:"Delhi", state:"Delhi", joinedAt:ISODate("2025-01-12"), loyaltyTier:"Gold", active:true},
  {_id:"C002", name:"Diya Mehta", email:"diya@example.com", city:"Mumbai", state:"Maharashtra", joinedAt:ISODate("2025-02-08"), loyaltyTier:"Silver", active:true},
  {_id:"C003", name:"Kabir Rao", email:"kabir@example.com", city:"Bengaluru", state:"Karnataka", joinedAt:ISODate("2025-03-14"), loyaltyTier:"Bronze", active:true},
  {_id:"C004", name:"Ananya Iyer", email:"ananya@example.com", city:"Chennai", state:"Tamil Nadu", joinedAt:ISODate("2025-04-03"), loyaltyTier:"Gold", active:true},
  {_id:"C005", name:"Vivaan Kapoor", email:"vivaan@example.com", city:"Jaipur", state:"Rajasthan", joinedAt:ISODate("2025-04-21"), loyaltyTier:"Silver", active:true},
  {_id:"C006", name:"Meera Nair", email:"meera@example.com", city:"Kochi", state:"Kerala", joinedAt:ISODate("2025-05-09"), loyaltyTier:"Bronze", active:true},
  {_id:"C007", name:"Arjun Verma", email:"arjun@example.com", city:"Noida", state:"Uttar Pradesh", joinedAt:ISODate("2025-06-17"), loyaltyTier:"Gold", active:true},
  {_id:"C008", name:"Sara Khan", email:"sara@example.com", city:"Hyderabad", state:"Telangana", joinedAt:ISODate("2025-07-02"), loyaltyTier:"Silver", active:true},
  {_id:"C009", name:"Rohan Das", email:"rohan@example.com", city:"Kolkata", state:"West Bengal", joinedAt:ISODate("2025-08-19"), loyaltyTier:"Bronze", active:true},
  {_id:"C010", name:"Ishita Patel", email:"ishita@example.com", city:"Ahmedabad", state:"Gujarat", joinedAt:ISODate("2025-09-11"), loyaltyTier:"Gold", active:true},
  {_id:"C011", name:"Neil Thomas", email:"neil@example.com", city:"Pune", state:"Maharashtra", joinedAt:ISODate("2025-10-05"), loyaltyTier:"Silver", active:true},
  {_id:"C012", name:"Tara Singh", email:"tara@example.com", city:"Gurugram", state:"Haryana", joinedAt:ISODate("2025-11-22"), loyaltyTier:"Bronze", active:false}
]);

// 2. MASTER DATA: PRODUCTS (12 documents)
db.products.insertMany([
  {_id:"P001", name:"Wireless Earbuds", category:"Electronics", unitPrice:2499, supplier:"SoundTech", active:true},
  {_id:"P002", name:"Smart Watch", category:"Electronics", unitPrice:4999, supplier:"TimePlus", active:true},
  {_id:"P003", name:"Bluetooth Speaker", category:"Electronics", unitPrice:1799, supplier:"SoundTech", active:true},
  {_id:"P004", name:"Mixer Grinder", category:"Home Appliances", unitPrice:3299, supplier:"HomeEase", active:true},
  {_id:"P005", name:"Air Fryer", category:"Home Appliances", unitPrice:6499, supplier:"HomeEase", active:true},
  {_id:"P006", name:"Backpack", category:"Fashion", unitPrice:2899, supplier:"UrbanCarry", active:true},
  {_id:"P007", name:"Desk Lamp", category:"Home", unitPrice:1499, supplier:"BrightLife", active:true},
  {_id:"P008", name:"Water Bottle", category:"Lifestyle", unitPrice:799, supplier:"HydroCo", active:true},
  {_id:"P009", name:"Yoga Mat", category:"Fitness", unitPrice:1199, supplier:"FitWorks", active:true},
  {_id:"P010", name:"Power Bank", category:"Electronics", unitPrice:2199, supplier:"VoltPro", active:true},
  {_id:"P011", name:"Laptop Stand", category:"Office", unitPrice:999, supplier:"WorkSpace", active:true},
  {_id:"P012", name:"Wireless Mouse", category:"Electronics", unitPrice:1899, supplier:"ClickTech", active:true}
]);

// 3. TRANSACTIONS: ORDERS (15 documents)
// items and shippingAddress are embedded; customerId and productId are references.
db.orders.insertMany([
  {_id:"O1001", customerId:"C001", orderDate:ISODate("2026-01-05"), status:"Delivered", items:[{productId:"P001",quantity:2,unitPrice:2499},{productId:"P008",quantity:1,unitPrice:799}], shippingAddress:{city:"Delhi",state:"Delhi",postalCode:"110001"}, totalAmount:5797},
  {_id:"O1002", customerId:"C002", orderDate:ISODate("2026-01-18"), status:"Delivered", items:[{productId:"P002",quantity:1,unitPrice:4999}], shippingAddress:{city:"Mumbai",state:"Maharashtra",postalCode:"400001"}, totalAmount:4999},
  {_id:"O1003", customerId:"C003", orderDate:ISODate("2026-02-03"), status:"Shipped", items:[{productId:"P003",quantity:2,unitPrice:1799}], shippingAddress:{city:"Bengaluru",state:"Karnataka",postalCode:"560001"}, totalAmount:3598},
  {_id:"O1004", customerId:"C004", orderDate:ISODate("2026-02-14"), status:"Delivered", items:[{productId:"P004",quantity:1,unitPrice:3299},{productId:"P008",quantity:2,unitPrice:799}], shippingAddress:{city:"Chennai",state:"Tamil Nadu",postalCode:"600001"}, totalAmount:4897},
  {_id:"O1005", customerId:"C005", orderDate:ISODate("2026-03-02"), status:"Cancelled", items:[{productId:"P005",quantity:1,unitPrice:6499}], shippingAddress:{city:"Jaipur",state:"Rajasthan",postalCode:"302001"}, totalAmount:6499},
  {_id:"O1006", customerId:"C006", orderDate:ISODate("2026-03-16"), status:"Delivered", items:[{productId:"P006",quantity:1,unitPrice:2899}], shippingAddress:{city:"Kochi",state:"Kerala",postalCode:"682001"}, totalAmount:2899},
  {_id:"O1007", customerId:"C007", orderDate:ISODate("2026-04-04"), status:"Processing", items:[{productId:"P007",quantity:2,unitPrice:1499}], shippingAddress:{city:"Noida",state:"Uttar Pradesh",postalCode:"201301"}, totalAmount:2998},
  {_id:"O1008", customerId:"C008", orderDate:ISODate("2026-04-19"), status:"Delivered", items:[{productId:"P009",quantity:1,unitPrice:1199},{productId:"P008",quantity:1,unitPrice:799}], shippingAddress:{city:"Hyderabad",state:"Telangana",postalCode:"500001"}, totalAmount:1998},
  {_id:"O1009", customerId:"C009", orderDate:ISODate("2026-05-01"), status:"Delivered", items:[{productId:"P010",quantity:2,unitPrice:2199}], shippingAddress:{city:"Kolkata",state:"West Bengal",postalCode:"700001"}, totalAmount:4398},
  {_id:"O1010", customerId:"C010", orderDate:ISODate("2026-05-11"), status:"Shipped", items:[{productId:"P011",quantity:2,unitPrice:999}], shippingAddress:{city:"Ahmedabad",state:"Gujarat",postalCode:"380001"}, totalAmount:1998},
  {_id:"O1011", customerId:"C011", orderDate:ISODate("2026-05-23"), status:"Delivered", items:[{productId:"P012",quantity:1,unitPrice:1899}], shippingAddress:{city:"Pune",state:"Maharashtra",postalCode:"411001"}, totalAmount:1899},
  {_id:"O1012", customerId:"C001", orderDate:ISODate("2026-06-02"), status:"Delivered", items:[{productId:"P002",quantity:1,unitPrice:4999},{productId:"P010",quantity:1,unitPrice:2199}], shippingAddress:{city:"Delhi",state:"Delhi",postalCode:"110001"}, totalAmount:7198},
  {_id:"O1013", customerId:"C003", orderDate:ISODate("2026-06-09"), status:"Placed", items:[{productId:"P003",quantity:1,unitPrice:1799}], shippingAddress:{city:"Bengaluru",state:"Karnataka",postalCode:"560001"}, totalAmount:1799},
  {_id:"O1014", customerId:"C004", orderDate:ISODate("2026-06-17"), status:"Delivered", items:[{productId:"P005",quantity:1,unitPrice:6499}], shippingAddress:{city:"Chennai",state:"Tamil Nadu",postalCode:"600001"}, totalAmount:6499},
  {_id:"O1015", customerId:"C006", orderDate:ISODate("2026-06-25"), status:"Delivered", items:[{productId:"P009",quantity:2,unitPrice:1199}], shippingAddress:{city:"Kochi",state:"Kerala",postalCode:"682001"}, totalAmount:2398}
]);

// 4. PAYMENTS (15 documents; one payment record per order)
db.payments.insertMany([
  {_id:"PAY001",orderId:"O1001",method:"UPI",paymentStatus:"Paid",amount:5797,paidAt:ISODate("2026-01-05")},
  {_id:"PAY002",orderId:"O1002",method:"Card",paymentStatus:"Paid",amount:4999,paidAt:ISODate("2026-01-18")},
  {_id:"PAY003",orderId:"O1003",method:"UPI",paymentStatus:"Paid",amount:3598,paidAt:ISODate("2026-02-03")},
  {_id:"PAY004",orderId:"O1004",method:"Card",paymentStatus:"Paid",amount:4897,paidAt:ISODate("2026-02-14")},
  {_id:"PAY005",orderId:"O1005",method:"Net Banking",paymentStatus:"Refunded",amount:6499,paidAt:ISODate("2026-03-02")},
  {_id:"PAY006",orderId:"O1006",method:"UPI",paymentStatus:"Paid",amount:2899,paidAt:ISODate("2026-03-16")},
  {_id:"PAY007",orderId:"O1007",method:"Wallet",paymentStatus:"Pending",amount:2998,paidAt:null},
  {_id:"PAY008",orderId:"O1008",method:"Card",paymentStatus:"Paid",amount:1998,paidAt:ISODate("2026-04-19")},
  {_id:"PAY009",orderId:"O1009",method:"UPI",paymentStatus:"Paid",amount:4398,paidAt:ISODate("2026-05-01")},
  {_id:"PAY010",orderId:"O1010",method:"COD",paymentStatus:"Pending",amount:1998,paidAt:null},
  {_id:"PAY011",orderId:"O1011",method:"Card",paymentStatus:"Paid",amount:1899,paidAt:ISODate("2026-05-23")},
  {_id:"PAY012",orderId:"O1012",method:"UPI",paymentStatus:"Paid",amount:7198,paidAt:ISODate("2026-06-02")},
  {_id:"PAY013",orderId:"O1013",method:"UPI",paymentStatus:"Pending",amount:1799,paidAt:null},
  {_id:"PAY014",orderId:"O1014",method:"Card",paymentStatus:"Paid",amount:6499,paidAt:ISODate("2026-06-17")},
  {_id:"PAY015",orderId:"O1015",method:"UPI",paymentStatus:"Paid",amount:2398,paidAt:ISODate("2026-06-25")}
]);

// 5. INVENTORY (12 documents; one record per product)
db.inventory.insertMany([
  {_id:"INV001",productId:"P001",warehouse:"Delhi",quantityOnHand:25,reorderLevel:8},
  {_id:"INV002",productId:"P002",warehouse:"Mumbai",quantityOnHand:12,reorderLevel:5},
  {_id:"INV003",productId:"P003",warehouse:"Bengaluru",quantityOnHand:30,reorderLevel:10},
  {_id:"INV004",productId:"P004",warehouse:"Chennai",quantityOnHand:9,reorderLevel:5},
  {_id:"INV005",productId:"P005",warehouse:"Delhi",quantityOnHand:4,reorderLevel:6},
  {_id:"INV006",productId:"P006",warehouse:"Kochi",quantityOnHand:16,reorderLevel:5},
  {_id:"INV007",productId:"P007",warehouse:"Noida",quantityOnHand:7,reorderLevel:4},
  {_id:"INV008",productId:"P008",warehouse:"Hyderabad",quantityOnHand:40,reorderLevel:12},
  {_id:"INV009",productId:"P009",warehouse:"Kochi",quantityOnHand:6,reorderLevel:8},
  {_id:"INV010",productId:"P010",warehouse:"Kolkata",quantityOnHand:14,reorderLevel:6},
  {_id:"INV011",productId:"P011",warehouse:"Ahmedabad",quantityOnHand:18,reorderLevel:5},
  {_id:"INV012",productId:"P012",warehouse:"Pune",quantityOnHand:11,reorderLevel:5}
]);

// Indexes to support common joins/lookups and search
db.customers.createIndex({email:1},{unique:true});
db.orders.createIndex({customerId:1});
db.orders.createIndex({orderDate:-1});
db.payments.createIndex({orderId:1},{unique:true});
db.inventory.createIndex({productId:1},{unique:true});

