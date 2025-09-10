const axios = require('axios');

// Your authorization token
const AUTH_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YzFiYWJjZmI1MzFkZjE3YjFiMDNhZSIsImlhdCI6MTc1NzUyODIxOSwiZXhwIjoxNzYwMTIwMjE5fQ.7A2vmuRZ_eHR34Jq7et00Q2IJNATJZ9fyCGunXfT9ts';

// API base URL - adjust if your server runs on different port
const API_BASE_URL = 'http://localhost:5000/api';

// Real-world product data
const productData = {
  electronics: [
    { name: 'iPhone 15 Pro', price: 999.99, description: 'Latest iPhone with titanium design and A17 Pro chip' },
    { name: 'Samsung Galaxy S24 Ultra', price: 1199.99, description: 'Premium Android smartphone with S Pen' },
    { name: 'MacBook Pro 16-inch', price: 2499.99, description: 'Professional laptop with M3 Max chip' },
    { name: 'Dell XPS 13', price: 1299.99, description: 'Ultrabook with InfinityEdge display' },
    { name: 'iPad Air', price: 599.99, description: 'Tablet with M2 chip and all-day battery' },
    { name: 'Sony WH-1000XM5', price: 399.99, description: 'Industry-leading noise canceling headphones' },
    { name: 'AirPods Pro', price: 249.99, description: 'Wireless earbuds with active noise cancellation' },
    { name: 'Nintendo Switch OLED', price: 349.99, description: 'Gaming console with vibrant OLED screen' },
    { name: 'PlayStation 5', price: 499.99, description: 'Next-gen gaming console with 4K gaming' },
    { name: 'Xbox Series X', price: 499.99, description: 'Most powerful Xbox console ever' },
    { name: 'Samsung 55" QLED TV', price: 1299.99, description: '4K Smart TV with Quantum Dot technology' },
    { name: 'LG OLED C3 65"', price: 1899.99, description: 'Premium OLED TV with perfect blacks' },
    { name: 'Apple Watch Series 9', price: 399.99, description: 'Smartwatch with health monitoring features' },
    { name: 'Fitbit Versa 4', price: 199.99, description: 'Fitness tracker with built-in GPS' },
    { name: 'Canon EOS R6 Mark II', price: 2499.99, description: 'Professional mirrorless camera' },
    { name: 'DJI Mini 4 Pro', price: 759.99, description: 'Compact drone with 4K video recording' },
    { name: 'GoPro Hero 12', price: 399.99, description: 'Action camera with 5.3K video' },
    { name: 'Amazon Echo Dot', price: 49.99, description: 'Smart speaker with Alexa voice assistant' },
    { name: 'Google Nest Hub', price: 99.99, description: 'Smart display with Google Assistant' },
    { name: 'Ring Video Doorbell', price: 99.99, description: 'Wi-Fi enabled video doorbell' }
  ],
  clothing: [
    { name: 'Nike Air Max 270', price: 150.99, description: 'Comfortable running shoes with Max Air cushioning' },
    { name: 'Adidas Ultraboost 22', price: 180.99, description: 'Premium running shoes with Boost technology' },
    { name: 'Levi\'s 501 Original Jeans', price: 89.99, description: 'Classic straight-fit jeans in blue denim' },
    { name: 'Uniqlo Heattech T-Shirt', price: 19.99, description: 'Thermal base layer for cold weather' },
    { name: 'Patagonia Better Sweater', price: 99.99, description: 'Fleece jacket made from recycled materials' },
    { name: 'North Face Nuptse Jacket', price: 199.99, description: 'Classic down jacket for winter' },
    { name: 'Lululemon Align Leggings', price: 98.99, description: 'High-rise yoga pants with buttery soft fabric' },
    { name: 'Under Armour Tech 2.0 T-Shirt', price: 24.99, description: 'Moisture-wicking athletic t-shirt' },
    { name: 'Champion Reverse Weave Hoodie', price: 65.99, description: 'Classic hoodie that won\'t shrink' },
    { name: 'Vans Old Skool', price: 65.99, description: 'Iconic skateboarding shoes' },
    { name: 'Converse Chuck Taylor All Star', price: 55.99, description: 'Classic canvas sneakers' },
    { name: 'Timberland 6-Inch Boots', price: 190.99, description: 'Premium leather work boots' },
    { name: 'Ray-Ban Aviator Sunglasses', price: 154.99, description: 'Classic aviator style sunglasses' },
    { name: 'Oakley Holbrook', price: 134.99, description: 'Sport sunglasses with Prizm lens technology' },
    { name: 'Rolex Submariner', price: 8100.99, description: 'Luxury diving watch with automatic movement' },
    { name: 'Apple Watch Sport Band', price: 49.99, description: 'Silicone band for Apple Watch' },
    { name: 'Hermès Silk Scarf', price: 425.99, description: 'Luxury silk scarf with iconic design' },
    { name: 'Gucci GG Marmont Bag', price: 1290.99, description: 'Leather shoulder bag with signature GG logo' },
    { name: 'Louis Vuitton Neverfull', price: 1890.99, description: 'Iconic tote bag in monogram canvas' },
    { name: 'Chanel No. 5 Perfume', price: 135.99, description: 'Classic women\'s fragrance' }
  ],
  books: [
    { name: 'The Great Gatsby', price: 12.99, description: 'Classic American novel by F. Scott Fitzgerald' },
    { name: 'To Kill a Mockingbird', price: 14.99, description: 'Harper Lee\'s masterpiece about justice and morality' },
    { name: '1984', price: 13.99, description: 'George Orwell\'s dystopian novel' },
    { name: 'Pride and Prejudice', price: 11.99, description: 'Jane Austen\'s romantic novel' },
    { name: 'The Catcher in the Rye', price: 13.99, description: 'J.D. Salinger\'s coming-of-age story' },
    { name: 'Harry Potter and the Sorcerer\'s Stone', price: 16.99, description: 'First book in the magical series' },
    { name: 'The Lord of the Rings', price: 19.99, description: 'J.R.R. Tolkien\'s epic fantasy trilogy' },
    { name: 'The Hobbit', price: 15.99, description: 'Tolkien\'s prelude to The Lord of the Rings' },
    { name: 'Dune', price: 17.99, description: 'Frank Herbert\'s science fiction masterpiece' },
    { name: 'The Handmaid\'s Tale', price: 15.99, description: 'Margaret Atwood\'s dystopian novel' },
    { name: 'Sapiens', price: 18.99, description: 'Yuval Noah Harari\'s history of humankind' },
    { name: 'Atomic Habits', price: 16.99, description: 'James Clear\'s guide to building good habits' },
    { name: 'The 7 Habits of Highly Effective People', price: 15.99, description: 'Stephen Covey\'s personal development classic' },
    { name: 'Thinking, Fast and Slow', price: 17.99, description: 'Daniel Kahneman\'s exploration of human thought' },
    { name: 'The Lean Startup', price: 16.99, description: 'Eric Ries\' methodology for startup success' },
    { name: 'Good to Great', price: 15.99, description: 'Jim Collins\' study of company transformation' },
    { name: 'The Art of War', price: 12.99, description: 'Sun Tzu\'s ancient military strategy text' },
    { name: 'Meditations', price: 13.99, description: 'Marcus Aurelius\' personal reflections' },
    { name: 'The Power of Now', price: 14.99, description: 'Eckhart Tolle\'s spiritual guide' },
    { name: 'Becoming', price: 18.99, description: 'Michelle Obama\'s memoir' }
  ],
  home: [
    { name: 'Dyson V15 Detect Vacuum', price: 749.99, description: 'Cordless vacuum with laser dust detection' },
    { name: 'Instant Pot Duo 7-in-1', price: 99.99, description: 'Electric pressure cooker with multiple functions' },
    { name: 'KitchenAid Stand Mixer', price: 379.99, description: 'Professional-grade stand mixer in various colors' },
    { name: 'Vitamix A3500 Blender', price: 549.99, description: 'High-performance blender with preset programs' },
    { name: 'Nespresso Vertuo Coffee Maker', price: 199.99, description: 'Single-serve coffee machine with capsule system' },
    { name: 'Breville Smart Oven', price: 249.99, description: 'Convection toaster oven with multiple functions' },
    { name: 'Casper Original Mattress', price: 1095.99, description: 'Memory foam mattress with zoned support' },
    { name: 'Purple Hybrid Mattress', price: 1299.99, description: 'Gel grid mattress for pressure relief' },
    { name: 'Brooklinen Luxe Sheets', price: 149.99, description: 'Premium sateen sheets in various colors' },
    { name: 'Parachute Linen Duvet Cover', price: 199.99, description: 'European flax linen duvet cover' },
    { name: 'West Elm Mid-Century Sofa', price: 1299.99, description: 'Modern sofa with clean lines' },
    { name: 'Article Sven Sofa', price: 1099.99, description: 'Scandinavian-inspired sectional sofa' },
    { name: 'IKEA Billy Bookcase', price: 79.99, description: 'Classic white bookcase with adjustable shelves' },
    { name: 'CB2 Acacia Wood Dining Table', price: 899.99, description: 'Solid wood dining table for 6 people' },
    { name: 'West Elm Pendant Light', price: 199.99, description: 'Modern brass pendant light fixture' },
    { name: 'Article Floor Lamp', price: 299.99, description: 'Minimalist floor lamp with adjustable head' },
    { name: 'Crate & Barrel Throw Pillow', price: 49.99, description: 'Decorative throw pillow in various patterns' },
    { name: 'Anthropologie Ceramic Vase', price: 89.99, description: 'Hand-glazed ceramic vase for flowers' },
    { name: 'CB2 Wall Mirror', price: 199.99, description: 'Round wall mirror with brass frame' },
    { name: 'West Elm Area Rug', price: 399.99, description: 'Handwoven area rug in neutral tones' }
  ],
  sports: [
    { name: 'Wilson Pro Staff Tennis Racket', price: 249.99, description: 'Professional tennis racket used by champions' },
    { name: 'Callaway Mavrik Driver', price: 399.99, description: 'Golf driver with AI-designed face' },
    { name: 'Nike Basketball', price: 29.99, description: 'Official size and weight basketball' },
    { name: 'Adidas Predator Soccer Cleats', price: 199.99, description: 'Professional soccer cleats with grip technology' },
    { name: 'Yoga Mat Premium', price: 79.99, description: 'Non-slip yoga mat with carrying strap' },
    { name: 'Bowflex Adjustable Dumbbells', price: 549.99, description: 'Space-saving adjustable weight system' },
    { name: 'Peloton Bike', price: 1445.99, description: 'Indoor cycling bike with live classes' },
    { name: 'NordicTrack Treadmill', price: 999.99, description: 'Folding treadmill with iFit technology' },
    { name: 'Garmin Forerunner 945', price: 599.99, description: 'GPS running watch with advanced metrics' },
    { name: 'Polar H10 Heart Rate Monitor', price: 89.99, description: 'Chest strap heart rate monitor' },
    { name: 'Yeti Rambler Water Bottle', price: 35.99, description: 'Insulated stainless steel water bottle' },
    { name: 'Hydro Flask Coffee Mug', price: 29.99, description: 'Temperature control coffee mug' },
    { name: 'Patagonia Black Hole Duffel', price: 129.99, description: 'Durable travel duffel bag' },
    { name: 'Osprey Atmos 65 Backpack', price: 249.99, description: 'Hiking backpack with ventilation system' },
    { name: 'Coleman Sundome Tent', price: 89.99, description: '4-person dome tent for camping' },
    { name: 'REI Co-op Sleeping Bag', price: 149.99, description: '3-season sleeping bag rated to 20°F' },
    { name: 'Black Diamond Headlamp', price: 39.99, description: 'Bright LED headlamp for outdoor activities' },
    { name: 'CamelBak Hydration Pack', price: 79.99, description: 'Hydration system for hiking and running' },
    { name: 'Speedo Competition Swimsuit', price: 49.99, description: 'High-performance swimsuit for competitive swimming' },
    { name: 'Oakley Flak 2.0 Sunglasses', price: 154.99, description: 'Sport sunglasses with Prizm lens technology' }
  ],
  toys: [
    { name: 'LEGO Creator Expert Set', price: 199.99, description: 'Detailed building set for adults and teens' },
    { name: 'Barbie Dreamhouse', price: 299.99, description: '3-story dollhouse with elevator and pool' },
    { name: 'Hot Wheels Track Set', price: 49.99, description: 'Loop-de-loop track for racing cars' },
    { name: 'Nerf N-Strike Elite Blaster', price: 29.99, description: 'Foam dart blaster with 25-dart capacity' },
    { name: 'Play-Doh Fun Factory', price: 19.99, description: 'Creative play set with multiple tools' },
    { name: 'Fisher-Price Laugh & Learn', price: 39.99, description: 'Interactive learning toy for toddlers' },
    { name: 'Melissa & Doug Wooden Blocks', price: 24.99, description: 'Natural wood building blocks set' },
    { name: 'Crayola Art Set', price: 34.99, description: 'Complete art supplies for young artists' },
    { name: 'VTech Learning Laptop', price: 49.99, description: 'Educational laptop for kids' },
    { name: 'Sylvanian Families House', price: 89.99, description: 'Charming animal family playset' },
    { name: 'Paw Patrol Tower', price: 79.99, description: 'Interactive rescue tower with sounds' },
    { name: 'Disney Princess Castle', price: 149.99, description: 'Magical castle playset with accessories' },
    { name: 'Transformers Optimus Prime', price: 59.99, description: 'Autobot leader that transforms from truck to robot' },
    { name: 'Marvel Legends Action Figure', price: 24.99, description: 'Detailed action figure with accessories' },
    { name: 'Pokemon Trading Card Booster Pack', price: 4.99, description: 'Random pack of Pokemon trading cards' },
    { name: 'Magic: The Gathering Booster Pack', price: 3.99, description: 'Random pack of Magic trading cards' },
    { name: 'Dungeons & Dragons Starter Set', price: 19.99, description: 'Complete introduction to D&D roleplaying' },
    { name: 'Settlers of Catan Board Game', price: 49.99, description: 'Strategy board game for 3-4 players' },
    { name: 'Ticket to Ride Board Game', price: 54.99, description: 'Train adventure board game' },
    { name: 'Jenga Classic Game', price: 14.99, description: 'Classic wooden block stacking game' }
  ],
  other: [
    { name: 'Amazon Gift Card $50', price: 50.00, description: 'Digital gift card for Amazon purchases' },
    { name: 'Starbucks Gift Card $25', price: 25.00, description: 'Gift card for coffee and food at Starbucks' },
    { name: 'Netflix 1-Month Subscription', price: 15.99, description: 'One month of unlimited streaming' },
    { name: 'Spotify Premium 1-Month', price: 9.99, description: 'Ad-free music streaming for one month' },
    { name: 'Adobe Creative Cloud 1-Month', price: 52.99, description: 'Full suite of creative software' },
    { name: 'Microsoft Office 365 1-Year', price: 69.99, description: 'Word, Excel, PowerPoint, and more' },
    { name: 'Google Play Store Gift Card $25', price: 25.00, description: 'Digital gift card for apps and games' },
    { name: 'Apple App Store Gift Card $25', price: 25.00, description: 'Gift card for iOS apps and games' },
    { name: 'Steam Gift Card $20', price: 20.00, description: 'Digital gift card for PC games' },
    { name: 'PlayStation Store Gift Card $25', price: 25.00, description: 'Gift card for PlayStation games' },
    { name: 'Xbox Gift Card $25', price: 25.00, description: 'Gift card for Xbox games and content' },
    { name: 'Uber Gift Card $30', price: 30.00, description: 'Gift card for rides and food delivery' },
    { name: 'DoorDash Gift Card $25', price: 25.00, description: 'Gift card for food delivery' },
    { name: 'Airbnb Gift Card $50', price: 50.00, description: 'Gift card for unique stays and experiences' },
    { name: 'REI Co-op Gift Card $50', price: 50.00, description: 'Gift card for outdoor gear and clothing' },
    { name: 'Sephora Gift Card $25', price: 25.00, description: 'Gift card for beauty and cosmetics' },
    { name: 'Ulta Beauty Gift Card $25', price: 25.00, description: 'Gift card for beauty products' },
    { name: 'Target Gift Card $25', price: 25.00, description: 'Gift card for general merchandise' },
    { name: 'Walmart Gift Card $25', price: 25.00, description: 'Gift card for everyday essentials' },
    { name: 'Home Depot Gift Card $25', price: 25.00, description: 'Gift card for home improvement' }
  ]
};

// Function to get random item from array
function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// Function to generate random stock quantity
function getRandomStock() {
  return Math.floor(Math.random() * 100) + 1; // 1-100
}

// Function to add slight price variation
function addPriceVariation(basePrice) {
  const variation = (Math.random() - 0.5) * 0.2; // ±10% variation
  return Math.round((basePrice * (1 + variation)) * 100) / 100;
}

// Function to create a single product via API
async function createProduct(productData) {
  try {
    const response = await axios.post(`${API_BASE_URL}/products`, productData, {
      headers: {
        'Authorization': `Bearer ${AUTH_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error creating product:', error.response?.data || error.message);
    return null;
  }
}

// Function to create all products
async function createAllProducts() {
  const totalProducts = 1000;
  let successCount = 0;
  let errorCount = 0;
  
  console.log(`Creating ${totalProducts} products...`);
  
  for (let i = 0; i < totalProducts; i++) {
    // Select random category
    const categories = Object.keys(productData);
    const category = getRandomItem(categories);
    
    // Get random product from category
    const baseProduct = getRandomItem(productData[category]);
    
    // Create product with variations
    const product = {
      name: `${baseProduct.name} ${i + 1}`,
      price: addPriceVariation(baseProduct.price),
      description: baseProduct.description,
      category: category,
      stock: getRandomStock()
    };
    
    const result = await createProduct(product);
    
    if (result && result.success) {
      successCount++;
    } else {
      errorCount++;
    }
    
    // Log progress every 50 products
    if ((i + 1) % 50 === 0) {
      console.log(`Progress: ${i + 1}/${totalProducts} products created. Success: ${successCount}, Errors: ${errorCount}`);
    }
    
    // Add small delay to avoid overwhelming the server
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  console.log(`\nCompleted! Successfully created: ${successCount} products`);
  console.log(`Errors: ${errorCount} products`);
}

// Run the script
createAllProducts().catch(console.error);
