import type { Product, Category, Testimonial, Order, User, Review } from '@/types';

export const categories: Category[] = [
  { id: 1, name: 'Fresh Fruits', icon: 'FaAppleAlt', image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400', itemCount: 48 },
  { id: 2, name: 'Vegetables', icon: 'FaCarrot', image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400', itemCount: 62 },
  { id: 3, name: 'Dairy & Eggs', icon: 'FaEgg', image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400', itemCount: 35 },
  { id: 4, name: 'Bakery', icon: 'FaBreadSlice', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', itemCount: 28 },
  { id: 5, name: 'Beverages', icon: 'FaCoffee', image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400', itemCount: 45 },
  { id: 6, name: 'Snacks', icon: 'FaCookie', image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400', itemCount: 56 },
  { id: 7, name: 'Rice & Grains', icon: 'FaSeedling', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400', itemCount: 32 },
  { id: 8, name: 'Spices', icon: 'FaPepperHot', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400', itemCount: 41 },
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Organic Red Apples',
    description: 'Fresh, crisp organic red apples handpicked from local orchards. Perfect for snacking, baking, or adding to salads. These apples are grown without synthetic pesticides and are rich in fiber and antioxidants.',
    price: 149,
    originalPrice: 189,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600',
    category: 'Fresh Fruits',
    subcategory: 'Apples',
    rating: 4.8,
    reviews: 124,
    stock: 50,
    unit: '1 lb',
    badge: '20% OFF',
    nutrients: { calories: '95', protein: '0.5g', carbs: '25g', fiber: '4g' }
  },
  {
    id: 2,
    name: 'Bananas Bunch',
    description: 'Sweet and creamy bananas, a perfect energy-boosting snack. Rich in potassium and vitamins, great for smoothies, cereals, or on-the-go snacking.',
    price: 109,
    originalPrice: 139,
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600',
    category: 'Fresh Fruits',
    subcategory: 'Tropical',
    rating: 4.6,
    reviews: 89,
    stock: 80,
    unit: '1 bunch',
    badge: 'Best Seller'
  },
  {
    id: 3,
    name: 'Fresh Strawberries',
    description: 'Juicy, sweet strawberries bursting with flavor. Perfect for desserts, smoothies, or eating fresh. High in vitamin C and antioxidants.',
    price: 169,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4b0a6?w=600',
    category: 'Fresh Fruits',
    subcategory: 'Berries',
    rating: 4.9,
    reviews: 156,
    stock: 35,
    unit: '16 oz',
    badge: 'Fresh'
  },
  {
    id: 4,
    name: 'Avocados (Hass)',
    description: 'Creamy Hass avocados with rich, buttery flavor. Perfect for guacamole, toast, or salads. Packed with healthy fats and nutrients.',
    price: 159,
    originalPrice: 189,
    image: 'https://images.unsplash.com/photo-1523049673856-38866de6c069?w=600',
    category: 'Fresh Fruits',
    subcategory: 'Tropical',
    rating: 4.7,
    reviews: 201,
    stock: 45,
    unit: '2 ct',
    badge: 'Popular'
  },
  {
    id: 5,
    name: 'Organic Carrots',
    description: 'Crisp, sweet organic carrots perfect for snacking, cooking, or juicing. Rich in beta-carotene and vitamins. Grown locally without pesticides.',
    price: 119,
    originalPrice: 149,
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600',
    category: 'Vegetables',
    subcategory: 'Root',
    rating: 4.5,
    reviews: 78,
    stock: 60,
    unit: '2 lb',
    nutrients: { calories: '25', protein: '0.6g', carbs: '6g', fiber: '2g' }
  },
  {
    id: 6,
    name: 'Fresh Broccoli',
    description: 'Nutrient-dense broccoli florets, perfect for steaming, roasting, or stir-frying. High in vitamins C and K, and a great source of fiber.',
    price: 129,
    originalPrice: 159,
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600',
    category: 'Vegetables',
    subcategory: 'Cruciferous',
    rating: 4.6,
    reviews: 92,
    stock: 40,
    unit: '1 head',
    badge: 'Organic'
  },
  {
    id: 7,
    name: 'Roma Tomatoes',
    description: 'Plump, flavorful Roma tomatoes ideal for sauces, canning, and salads. Meaty texture with fewer seeds and rich tomato flavor.',
    price: 115,
    originalPrice: 145,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600',
    category: 'Vegetables',
    subcategory: 'Tomatoes',
    rating: 4.4,
    reviews: 67,
    stock: 55,
    unit: '1 lb'
  },
  {
    id: 8,
    name: 'Fresh Spinach',
    description: 'Tender baby spinach leaves, pre-washed and ready to use. Perfect for salads, smoothies, or cooking. Packed with iron and vitamins.',
    price: 139,
    originalPrice: 169,
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600',
    category: 'Vegetables',
    subcategory: 'Leafy',
    rating: 4.7,
    reviews: 113,
    stock: 38,
    unit: '10 oz',
    badge: 'Organic'
  },
  {
    id: 9,
    name: 'Whole Milk (1 Gallon)',
    description: 'Fresh whole milk from local dairy farms. Rich, creamy, and packed with calcium and vitamin D. Perfect for drinking, cooking, or baking.',
    price: 159,
    originalPrice: 189,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600',
    category: 'Dairy & Eggs',
    subcategory: 'Milk',
    rating: 4.8,
    reviews: 245,
    stock: 30,
    unit: '1 gal'
  },
  {
    id: 10,
    name: 'Large Eggs (12 ct)',
    description: 'Farm-fresh large eggs from free-range hens. Perfect for breakfast, baking, or any recipe. Rich in protein and essential nutrients.',
    price: 149,
    originalPrice: 179,
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600',
    category: 'Dairy & Eggs',
    subcategory: 'Eggs',
    rating: 4.9,
    reviews: 312,
    stock: 65,
    unit: '12 ct',
    badge: 'Best Seller'
  },
  {
    id: 11,
    name: 'Greek Yogurt',
    description: 'Creamy, thick Greek yogurt with live and active cultures. High in protein, perfect for breakfast, smoothies, or as a healthy snack.',
    price: 169,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600',
    category: 'Dairy & Eggs',
    subcategory: 'Yogurt',
    rating: 4.7,
    reviews: 178,
    stock: 42,
    unit: '32 oz',
    nutrients: { calories: '100', protein: '17g', carbs: '6g', fat: '0g' }
  },
  {
    id: 12,
    name: 'Cheddar Cheese Block',
    description: 'Sharp cheddar cheese aged to perfection. Rich, bold flavor perfect for sandwiches, burgers, or cheese boards. Made from quality milk.',
    price: 179,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1618167293843-cee3f1e6c74c?w=600',
    category: 'Dairy & Eggs',
    subcategory: 'Cheese',
    rating: 4.6,
    reviews: 94,
    stock: 28,
    unit: '16 oz'
  },
  {
    id: 13,
    name: 'Sourdough Bread',
    description: 'Artisan sourdough bread with a crispy crust and soft, tangy interior. Naturally leavened and baked fresh daily.',
    price: 189,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=600',
    category: 'Bakery',
    subcategory: 'Bread',
    rating: 4.8,
    reviews: 167,
    stock: 22,
    unit: '1 loaf',
    badge: 'Fresh Baked'
  },
  {
    id: 14,
    name: 'Chocolate Chip Cookies',
    description: 'Soft-baked chocolate chip cookies made with real butter and premium chocolate chips. The perfect sweet treat for any occasion.',
    price: 149,
    originalPrice: 179,
    image: 'https://images.unsplash.com/photo-1499636138143-bd649043ea52?w=600',
    category: 'Bakery',
    subcategory: 'Cookies',
    rating: 4.7,
    reviews: 134,
    stock: 30,
    unit: '12 ct'
  },
  {
    id: 15,
    name: 'Orange Juice',
    description: '100% pure squeezed orange juice, not from concentrate. No added sugars or preservatives. Packed with vitamin C.',
    price: 159,
    originalPrice: 189,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600',
    category: 'Beverages',
    subcategory: 'Juice',
    rating: 4.6,
    reviews: 89,
    stock: 48,
    unit: '64 oz',
    badge: '100% Pure'
  },
  {
    id: 16,
    name: 'Green Tea (24 pk)',
    description: 'Refreshing green tea with natural antioxidants. Light, clean taste perfect for any time of day. Zero calories, naturally refreshing.',
    price: 199,
    originalPrice: 249,
    image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=600',
    category: 'Beverages',
    subcategory: 'Tea',
    rating: 4.5,
    reviews: 76,
    stock: 35,
    unit: '24 bottles'
  },
  {
    id: 17,
    name: 'Potato Chips',
    description: 'Crispy, lightly salted potato chips made from premium potatoes. The perfect crunchy snack for any occasion.',
    price: 119,
    originalPrice: 149,
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600',
    category: 'Snacks',
    subcategory: 'Chips',
    rating: 4.4,
    reviews: 198,
    stock: 70,
    unit: '8 oz'
  },
  {
    id: 18,
    name: 'Mixed Nuts',
    description: 'Premium blend of almonds, cashews, walnuts, and pecans. Lightly roasted and salted for the perfect healthy snack.',
    price: 189,
    originalPrice: 219,
    image: 'https://images.unsplash.com/photo-1536591375315-1988d6960545?w=600',
    category: 'Snacks',
    subcategory: 'Nuts',
    rating: 4.7,
    reviews: 145,
    stock: 25,
    unit: '16 oz',
    badge: 'Healthy'
  },
  {
    id: 19,
    name: 'Basmati Rice',
    description: 'Premium aged basmati rice with long, fragrant grains. Perfect for pilafs, biryanis, or as a side dish. Non-GMO and gluten-free.',
    price: 179,
    originalPrice: 209,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600',
    category: 'Rice & Grains',
    subcategory: 'Rice',
    rating: 4.8,
    reviews: 203,
    stock: 40,
    unit: '5 lb'
  },
  {
    id: 20,
    name: 'Quinoa',
    description: 'Organic quinoa, a complete protein superfood. Light, fluffy texture with a nutty flavor. Perfect for salads, bowls, or as a rice alternative.',
    price: 169,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600',
    category: 'Rice & Grains',
    subcategory: 'Grains',
    rating: 4.6,
    reviews: 87,
    stock: 32,
    unit: '2 lb',
    badge: 'Superfood'
  },
  {
    id: 21,
    name: 'Ground Turmeric',
    description: 'Premium ground turmeric with vibrant golden color. Essential for curries, golden milk, and health drinks. Anti-inflammatory properties.',
    price: 129,
    originalPrice: 159,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600',
    category: 'Spices',
    subcategory: 'Ground',
    rating: 4.7,
    reviews: 112,
    stock: 50,
    unit: '4 oz'
  },
  {
    id: 22,
    name: 'Cinnamon Sticks',
    description: 'Aromatic cinnamon sticks for baking, beverages, and cooking. Sweet, warm flavor perfect for desserts and spiced drinks.',
    price: 139,
    originalPrice: 169,
    image: 'https://images.unsplash.com/photo-1556687772-16c6bb17b6b6?w=600',
    category: 'Spices',
    subcategory: 'Whole',
    rating: 4.8,
    reviews: 95,
    stock: 38,
    unit: '3 oz'
  },
  {
    id: 23,
    name: 'Blueberries',
    description: 'Sweet, plump blueberries bursting with antioxidants. Perfect for pancakes, smoothies, or snacking. Freshly picked and packed.',
    price: 159,
    originalPrice: 189,
    image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600',
    category: 'Fresh Fruits',
    subcategory: 'Berries',
    rating: 4.8,
    reviews: 143,
    stock: 28,
    unit: '6 oz',
    badge: 'Antioxidant'
  },
  {
    id: 24,
    name: 'Sweet Potatoes',
    description: 'Nutritious sweet potatoes with orange flesh. Naturally sweet and versatile - great for baking, mashing, or fries.',
    price: 125,
    originalPrice: 155,
    image: 'https://images.unsplash.com/photo-1596097635121-14b63b7a0c19?w=600',
    category: 'Vegetables',
    subcategory: 'Root',
    rating: 4.6,
    reviews: 76,
    stock: 45,
    unit: '3 lb'
  },
  {
    id: 25,
    name: 'Butter (Unsalted)',
    description: 'Creamy unsalted butter made from fresh cream. Perfect for baking, cooking, or spreading. No artificial additives.',
    price: 169,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600',
    category: 'Dairy & Eggs',
    subcategory: 'Butter',
    rating: 4.7,
    reviews: 156,
    stock: 35,
    unit: '16 oz'
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    rating: 5,
    comment: 'LocalMart has completely changed how I shop for groceries. The produce is always fresh and delivery is super fast!',
    date: '2024-12-15'
  },
  {
    id: 2,
    name: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    rating: 5,
    comment: 'Amazing selection of organic products at great prices. The app is so easy to use and the customer service is excellent.',
    date: '2024-11-28'
  },
  {
    id: 3,
    name: 'Emily Davis',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    rating: 4,
    comment: 'Love the variety of products available. The quality is consistently good and I appreciate the eco-friendly packaging options.',
    date: '2024-11-10'
  },
  {
    id: 4,
    name: 'David Wilson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
    rating: 5,
    comment: 'Best grocery delivery service I have used. Fresh produce, competitive prices, and reliable delivery times. Highly recommend!',
    date: '2024-10-22'
  },
  {
    id: 5,
    name: 'Jessica Martinez',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
    rating: 5,
    comment: 'The quality of fruits and vegetables is outstanding. Everything arrives fresh and perfectly packaged. My go-to grocery store!',
    date: '2024-10-05'
  },
];

export const reviews: Review[] = [
  {
    id: 1,
    userName: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    rating: 5,
    date: '2024-12-10',
    comment: 'Absolutely love these apples! They are so crisp and sweet. Perfect for my morning smoothies. Will definitely order again.',
    helpful: 24
  },
  {
    id: 2,
    userName: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    rating: 5,
    date: '2024-11-25',
    comment: 'Best organic apples I have found. Great flavor and always fresh. My kids love them as snacks.',
    helpful: 18
  },
  {
    id: 3,
    userName: 'Emily Davis',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    rating: 4,
    date: '2024-11-15',
    comment: 'Good quality apples. They arrived in perfect condition. Would be nice to have more variety options.',
    helpful: 12
  },
  {
    id: 4,
    userName: 'David Wilson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
    rating: 5,
    date: '2024-10-30',
    comment: 'These are the crunchiest apples ever! Great for baking pies. My family loves them.',
    helpful: 9
  }
];

export const sampleUser: User = {
  id: '1',
  name: 'John Smith',
  email: 'john.smith@email.com',
  phone: '(555) 123-4567',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
  addresses: [
    {
      id: '1',
      fullName: 'John Smith',
      phone: '(555) 123-4567',
      street: '123 Main Street, Apt 4B',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      isDefault: true
    },
    {
      id: '2',
      fullName: 'John Smith',
      phone: '(555) 987-6543',
      street: '456 Oak Avenue',
      city: 'Brooklyn',
      state: 'NY',
      zipCode: '11201',
      isDefault: false
    }
  ],
  orders: [
    {
      id: 'ORD-2024-001',
      date: '2024-12-15',
      status: 'delivered',
      items: [
        { product: products[0], quantity: 2 },
        { product: products[5], quantity: 1 },
        { product: products[9], quantity: 1 }
      ],
      total: 18.26,
      address: {
        id: '1',
        fullName: 'John Smith',
        phone: '(555) 123-4567',
        street: '123 Main Street, Apt 4B',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        isDefault: true
      },
      estimatedDelivery: '2024-12-18'
    },
    {
      id: 'ORD-2024-002',
      date: '2024-12-20',
      status: 'shipped',
      items: [
        { product: products[3], quantity: 1 },
        { product: products[8], quantity: 1 },
        { product: products[12], quantity: 2 }
      ],
      total: 20.26,
      address: {
        id: '1',
        fullName: 'John Smith',
        phone: '(555) 123-4567',
        street: '123 Main Street, Apt 4B',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        isDefault: true
      },
      estimatedDelivery: '2024-12-23'
    },
    {
      id: 'ORD-2024-003',
      date: '2024-12-22',
      status: 'processing',
      items: [
        { product: products[2], quantity: 1 },
        { product: products[10], quantity: 1 },
        { product: products[14], quantity: 1 }
      ],
      total: 14.77,
      address: {
        id: '2',
        fullName: 'John Smith',
        phone: '(555) 987-6543',
        street: '456 Oak Avenue',
        city: 'Brooklyn',
        state: 'NY',
        zipCode: '11201',
        isDefault: false
      },
      estimatedDelivery: '2024-12-26'
    }
  ]
};

export const trackingOrder: Order = {
  id: 'ORD-2024-002',
  date: '2024-12-20',
  status: 'out_for_delivery',
  items: [
    { product: products[3], quantity: 1 },
    { product: products[8], quantity: 1 },
    { product: products[12], quantity: 2 }
  ],
  total: 20.26,
  address: {
    id: '1',
    fullName: 'John Smith',
    phone: '(555) 123-4567',
    street: '123 Main Street, Apt 4B',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    isDefault: true
  },
  estimatedDelivery: '2024-12-23'
};
