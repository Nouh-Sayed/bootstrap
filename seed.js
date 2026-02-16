const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const sampleProducts = [
  {
    title: "Model S-11",
    description: "Watch model S-11 high quality.",
    price: 50,
    image: "new_product1.png",
    category: "new"
  },
  {
    title: "Model S-12",
    description: "Elegant watch S-12.",
    price: 55,
    image: "new_product2.png",
    category: "new"
  }
];

Product.insertMany(sampleProducts)
  .then(() => {
    console.log("✅ Products added");
    mongoose.disconnect();
  })
  .catch(err => console.error(err));