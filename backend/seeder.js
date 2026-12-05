// seeder.js
// Fills the database with demo users and products:   npm run seed
// Deletes all data:                                  npm run seed:destroy
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const users = require('./data/users');
const products = require('./data/products');
const User = require('./models/userModel');
const Product = require('./models/productModel');
const Order = require('./models/orderModel');

const clearAll = async () => {
  await Order.deleteMany();
  await Product.deleteMany();
  await User.deleteMany();
};

const importData = async () => {
  await clearAll();

  // create() (not insertMany) so the pre-save hook hashes each password
  const createdUsers = await User.create(users);
  const adminUser = createdUsers.find((u) => u.isAdmin);

  await Product.insertMany(products.map((p) => ({ ...p, user: adminUser._id })));
  console.log(`Imported ${createdUsers.length} users and ${products.length} products`);
};

const run = async () => {
  await connectDB();
  try {
    if (process.argv[2] === '-d') {
      await clearAll();
      console.log('All data destroyed');
    } else {
      await importData();
    }
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

run();
