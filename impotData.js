const mongoose = require('mongoose');
const fs = require('fs');

// ربط مع قاعدة البيانات
mongoose.connect('mongodb://localhost:27017/watchstore', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB connected');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

// موديل المنتجات (Schema)
const productSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  image: String,
  category: String,
  stock: Number
});

const Product = mongoose.model('Product', productSchema);

// قراءة ملف JSON
const products = JSON.parse(fs.readFileSync('./products.json', 'utf-8'));

// استيراد البيانات للقاعدة
const importData = async () => {
  try {
    await Product.deleteMany(); // تمسح كل البيانات القديمة لو حابب تبدأ من جديد
    await Product.insertMany(products);
    console.log('Data Imported Successfully');
    process.exit();
  } catch (err) {
    console.error('Error importing data:', err);
    process.exit(1);
  }
};

importData();