const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Review = require('../models/Review');
const Wishlist = require('../models/Wishlist');

// Load env variables
dotenv.config({ path: path.join(__dirname, '../.env') });

const productsData = [
  {
    name: 'Organic Red Apples',
    description: 'Fresh, crisp organic red apples handpicked from local orchards. Perfect for snacking, baking, or adding to salads. These apples are grown without synthetic pesticides and are rich in fiber and antioxidants.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600',
    category: 'Fresh Fruits',
    subcategory: 'Apples',
    rating: 4.8,
    reviewsCount: 124,
    stock: 50,
    unit: '1 lb',
    badge: '20% OFF',
    nutrients: { calories: '95', protein: '0.5g', carbs: '25g', fiber: '4g', fat: '0.3g' }
  },
  {
    name: 'Bananas Bunch',
    description: 'Sweet and creamy bananas, a perfect energy-boosting snack. Rich in potassium and vitamins, great for smoothies, cereals, or on-the-go snacking.',
    price: 109,
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600',
    category: 'Fresh Fruits',
    subcategory: 'Tropical',
    rating: 4.6,
    reviewsCount: 89,
    stock: 80,
    unit: '1 bunch',
    badge: 'Best Seller'
  },
  {
    name: 'Fresh Strawberries',
    description: 'Juicy, sweet strawberries bursting with flavor. Perfect for desserts, smoothies, or eating fresh. High in vitamin C and antioxidants.',
    price: 169,
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4b0a6?w=600',
    category: 'Fresh Fruits',
    subcategory: 'Berries',
    rating: 4.9,
    reviewsCount: 156,
    stock: 35,
    unit: '16 oz',
    badge: 'Fresh'
  },
  {
    name: 'Avocados (Hass)',
    description: 'Creamy Hass avocados with rich, buttery flavor. Perfect for guacamole, toast, or salads. Packed with healthy fats and nutrients.',
    price: 159,
    image: 'https://images.unsplash.com/photo-1523049673856-38866de6c069?w=600',
    category: 'Fresh Fruits',
    subcategory: 'Tropical',
    rating: 4.7,
    reviewsCount: 201,
    stock: 45,
    unit: '2 ct',
    badge: 'Popular'
  },
  {
    name: 'Organic Carrots',
    description: 'Crisp, sweet organic carrots perfect for snacking, cooking, or juicing. Rich in beta-carotene and vitamins. Grown locally without pesticides.',
    price: 119,
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600',
    category: 'Vegetables',
    subcategory: 'Root',
    rating: 4.5,
    reviewsCount: 78,
    stock: 60,
    unit: '2 lb',
    nutrients: { calories: '25', protein: '0.6g', carbs: '6g', fiber: '2g', fat: '0.1g' }
  },
  {
    name: 'Fresh Broccoli',
    description: 'Nutrient-dense broccoli florets, perfect for steaming, roasting, or stir-frying. High in vitamins C and K, and a great source of fiber.',
    price: 129,
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600',
    category: 'Vegetables',
    subcategory: 'Cruciferous',
    rating: 4.6,
    reviewsCount: 92,
    stock: 40,
    unit: '1 head',
    badge: 'Organic'
  },
  {
    name: 'Roma Tomatoes',
    description: 'Plump, flavorful Roma tomatoes ideal for sauces, canning, and salads. Meaty texture with fewer seeds and rich tomato flavor.',
    price: 115,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600',
    category: 'Vegetables',
    subcategory: 'Tomatoes',
    rating: 4.4,
    reviewsCount: 67,
    stock: 55,
    unit: '1 lb'
  },
  {
    name: 'Fresh Spinach',
    description: 'Tender baby spinach leaves, pre-washed and ready to use. Perfect for salads, smoothies, or cooking. Packed with iron and vitamins.',
    price: 139,
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600',
    category: 'Vegetables',
    subcategory: 'Leafy',
    rating: 4.7,
    reviewsCount: 113,
    stock: 38,
    unit: '10 oz',
    badge: 'Organic'
  },
  {
    name: 'Whole Milk (1 Gallon)',
    description: 'Fresh whole milk from local dairy farms. Rich, creamy, and packed with calcium and vitamin D. Perfect for drinking, cooking, or baking.',
    price: 159,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600',
    category: 'Dairy & Eggs',
    subcategory: 'Milk',
    rating: 4.8,
    reviewsCount: 245,
    stock: 30,
    unit: '1 gal'
  },
  {
    name: 'Large Eggs (12 ct)',
    description: 'Farm-fresh large eggs from free-range hens. Perfect for breakfast, baking, or any recipe. Rich in protein and essential nutrients.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600',
    category: 'Dairy & Eggs',
    subcategory: 'Eggs',
    rating: 4.9,
    reviewsCount: 312,
    stock: 65,
    unit: '12 ct',
    badge: 'Best Seller'
  },
  {
    name: 'Greek Yogurt',
    description: 'Creamy, thick Greek yogurt with live and active cultures. High in protein, perfect for breakfast, smoothies, or as a healthy snack.',
    price: 169,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600',
    category: 'Dairy & Eggs',
    subcategory: 'Yogurt',
    rating: 4.7,
    reviewsCount: 178,
    stock: 42,
    unit: '32 oz',
    nutrients: { calories: '100', protein: '17g', carbs: '6g', fat: '0g', fiber: '0g' }
  },
  {
    name: 'Cheddar Cheese Block',
    description: 'Sharp cheddar cheese aged to perfection. Rich, bold flavor perfect for sandwiches, burgers, or cheese boards. Made from quality milk.',
    price: 179,
    image: 'https://images.unsplash.com/photo-1618167293843-cee3f1e6c74c?w=600',
    category: 'Dairy & Eggs',
    subcategory: 'Cheese',
    rating: 4.6,
    reviewsCount: 94,
    stock: 28,
    unit: '16 oz'
  },
  {
    name: 'Sourdough Bread',
    description: 'Artisan sourdough bread with a crispy crust and soft, tangy interior. Naturally leavened and baked fresh daily.',
    price: 189,
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=600',
    category: 'Bakery',
    subcategory: 'Bread',
    rating: 4.8,
    reviewsCount: 167,
    stock: 22,
    unit: '1 loaf',
    badge: 'Fresh Baked'
  },
  {
    name: 'Chocolate Chip Cookies',
    description: 'Soft-baked chocolate chip cookies made with real butter and premium chocolate chips. The perfect sweet treat for any occasion.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1499636138143-bd649043ea52?w=600',
    category: 'Bakery',
    subcategory: 'Cookies',
    rating: 4.7,
    reviewsCount: 134,
    stock: 30,
    unit: '12 ct'
  },
  {
    name: 'Orange Juice',
    description: '100% pure squeezed orange juice, not from concentrate. No added sugars or preservatives. Packed with vitamin C.',
    price: 159,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600',
    category: 'Beverages',
    subcategory: 'Juice',
    rating: 4.6,
    reviewsCount: 89,
    stock: 48,
    unit: '64 oz',
    badge: '100% Pure'
  },
  {
    name: 'Green Tea (24 pk)',
    description: 'Refreshing green tea with natural antioxidants. Light, clean taste perfect for any time of day. Zero calories, naturally refreshing.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=600',
    category: 'Beverages',
    subcategory: 'Tea',
    rating: 4.5,
    reviewsCount: 76,
    stock: 35,
    unit: '24 bottles'
  },
  {
    name: 'Potato Chips',
    description: 'Crispy, lightly salted potato chips made from premium potatoes. The perfect crunchy snack for any occasion.',
    price: 119,
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600',
    category: 'Snacks',
    subcategory: 'Chips',
    rating: 4.4,
    reviewsCount: 198,
    stock: 70,
    unit: '8 oz'
  },
  {
    name: 'Mixed Nuts',
    description: 'Premium blend of almonds, cashews, walnuts, and pecans. Lightly roasted and salted for the perfect healthy snack.',
    price: 189,
    image: 'https://images.unsplash.com/photo-1536591375315-1988d6960545?w=600',
    category: 'Snacks',
    subcategory: 'Nuts',
    rating: 4.7,
    reviewsCount: 145,
    stock: 25,
    unit: '16 oz',
    badge: 'Healthy'
  },
  {
    name: 'Basmati Rice',
    description: 'Premium aged basmati rice with long, fragrant grains. Perfect for pilafs, biryanis, or as a side dish. Non-GMO and gluten-free.',
    price: 179,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600',
    category: 'Rice & Grains',
    subcategory: 'Rice',
    rating: 4.8,
    reviewsCount: 203,
    stock: 40,
    unit: '5 lb'
  },
  {
    name: 'Quinoa',
    description: 'Organic quinoa, a complete protein superfood. Light, fluffy texture with a nutty flavor. Perfect for salads, bowls, or as a rice alternative.',
    price: 169,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600',
    category: 'Rice & Grains',
    subcategory: 'Grains',
    rating: 4.6,
    reviewsCount: 87,
    stock: 32,
    unit: '2 lb',
    badge: 'Superfood'
  },
  {
    name: 'Ground Turmeric',
    description: 'Premium ground turmeric with vibrant golden color. Essential for curries, golden milk, and health drinks. Anti-inflammatory properties.',
    price: 129,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600',
    category: 'Spices',
    subcategory: 'Ground',
    rating: 4.7,
    reviewsCount: 112,
    stock: 50,
    unit: '4 oz'
  },
  {
    name: 'Cinnamon Sticks',
    description: 'Aromatic cinnamon sticks for baking, beverages, and cooking. Sweet, warm flavor perfect for desserts and spiced drinks.',
    price: 139,
    image: 'https://images.unsplash.com/photo-1556687772-16c6bb17b6b6?w=600',
    category: 'Spices',
    subcategory: 'Whole',
    rating: 4.8,
    reviewsCount: 95,
    stock: 38,
    unit: '3 oz'
  },
  {
    name: 'Blueberries',
    description: 'Sweet, plump blueberries bursting with antioxidants. Perfect for pancakes, smoothies, or snacking. Freshly picked and packed.',
    price: 159,
    image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600',
    category: 'Fresh Fruits',
    subcategory: 'Berries',
    rating: 4.8,
    reviewsCount: 143,
    stock: 28,
    unit: '6 oz',
    badge: 'Antioxidant'
  },
  {
    name: 'Sweet Potatoes',
    description: 'Nutritious sweet potatoes with orange flesh. Naturally sweet and versatile - great for baking, mashing, or fries.',
    price: 125,
    image: 'https://images.unsplash.com/photo-1596097635121-14b63b7a0c19?w=600',
    category: 'Vegetables',
    subcategory: 'Root',
    rating: 4.6,
    reviewsCount: 76,
    stock: 45,
    unit: '3 lb'
  },
  {
    name: 'Butter (Unsalted)',
    description: 'Creamy unsalted butter made from fresh cream. Perfect for baking, cooking, or spreading. No artificial additives.',
    price: 169,
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600',
    category: 'Dairy & Eggs',
    subcategory: 'Butter',
    rating: 4.7,
    reviewsCount: 156,
    stock: 35,
    unit: '16 oz'
  }
];

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';
    console.log(`Seeder connecting to: ${mongoUri}`);
    await mongoose.connect(mongoUri);

    // Clear existing database collections
    await User.deleteMany();
    await Product.deleteMany();
    await Cart.deleteMany();
    await Order.deleteMany();
    await Review.deleteMany();
    await Wishlist.deleteMany();
    console.log('Database collections cleared.');

    // Seed Products
    const seededProducts = await Product.insertMany(productsData);
    console.log(`${seededProducts.length} Products seeded successfully.`);

    // Seed Users (Passwords are hashed in pre-save hooks)
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@localmart.com',
      password: 'adminpassword',
      phone: '(555) 000-1111',
      role: 'admin'
    });
    console.log(`Admin User seeded: ${adminUser.email}`);

    const regularUser = await User.create({
      name: 'John Smith',
      email: 'john.smith@email.com',
      password: 'userpassword',
      phone: '(555) 123-4567',
      role: 'user',
      addresses: [
        {
          fullName: 'John Smith',
          phone: '(555) 123-4567',
          street: '123 Main Street, Apt 4B',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          isDefault: true
        },
        {
          fullName: 'John Smith',
          phone: '(555) 987-6543',
          street: '456 Oak Avenue',
          city: 'Brooklyn',
          state: 'NY',
          zipCode: '11201',
          isDefault: false
        }
      ]
    });
    console.log(`Regular User seeded: ${regularUser.email}`);

    // Seed a sample Cart for regularUser
    const sampleCart = await Cart.create({
      userId: regularUser._id,
      products: [
        { productId: seededProducts[0]._id, quantity: 2 }, // Apples
        { productId: seededProducts[5]._id, quantity: 1 }, // Broccoli
        { productId: seededProducts[9]._id, quantity: 1 }  // Eggs
      ],
      totalPrice: Number((seededProducts[0].price * 2 + seededProducts[5].price + seededProducts[9].price).toFixed(2))
    });
    console.log('Sample shopping cart seeded for John Smith.');

    // Seed a sample Wishlist for regularUser
    await Wishlist.create({
      userId: regularUser._id,
      products: [seededProducts[1]._id, seededProducts[2]._id] // Bananas, Strawberries
    });
    console.log('Sample wishlist seeded.');

    // Seed some Reviews
    const review1 = await Review.create({
      userId: regularUser._id,
      productId: seededProducts[0]._id,
      rating: 5,
      comment: 'Absolutely love these apples! They are so crisp and sweet. Perfect for my morning smoothies. Will definitely order again.'
    });
    const review2 = await Review.create({
      userId: regularUser._id,
      productId: seededProducts[5]._id,
      rating: 4,
      comment: 'Nice fresh broccoli, arrived clean and crunchy.'
    });
    console.log('Sample reviews seeded.');

    // Recalculate ratings stats for products that got reviews
    await Product.findByIdAndUpdate(seededProducts[0]._id, { rating: 5, reviewsCount: 1 });
    await Product.findByIdAndUpdate(seededProducts[5]._id, { rating: 4, reviewsCount: 1 });

    // Seed a sample Order for regularUser
    await Order.create({
      userId: regularUser._id,
      products: [
        { productId: seededProducts[0]._id, quantity: 2, price: seededProducts[0].price },
        { productId: seededProducts[5]._id, quantity: 1, price: seededProducts[5].price },
        { productId: seededProducts[9]._id, quantity: 1, price: seededProducts[9].price }
      ],
      totalAmount: 18.26,
      shippingAddress: regularUser.addresses[0],
      paymentMethod: 'COD',
      orderStatus: 'Delivered',
      trackingId: 'LM-20241215-9921',
      orderDate: new Date('2024-12-15')
    });
    console.log('Sample order seeded.');

    console.log('Database seeding completed successfully!');
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seeding database error:', error);
    process.exit(1);
  }
};

seedDB();
