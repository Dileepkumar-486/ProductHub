# Product Seeding Scripts

This directory contains scripts to populate your database with 1000 realistic products.

## Files

- `seedProducts.js` - Direct database seeding (requires MongoDB connection)
- `seedProductsAPI.js` - API-based seeding (uses your authentication token)
- `runSeed.bat` - Windows batch file to run the API seeding script

## Quick Start (Recommended)

1. Make sure your backend server is running:
   ```bash
   npm run dev
   ```

2. Run the seeding script:
   ```bash
   # On Windows
   runSeed.bat
   
   # Or manually
   npm install
   node seedProductsAPI.js
   ```

## What the Script Does

- Creates 1000 products with realistic names, prices, and descriptions
- Uses real-world product data from major brands
- Distributes products across all categories:
  - Electronics (iPhones, laptops, gaming consoles, etc.)
  - Clothing (Nike, Adidas, designer brands, etc.)
  - Books (classics, bestsellers, educational)
  - Home (appliances, furniture, decor)
  - Sports (equipment, apparel, accessories)
  - Toys (LEGO, board games, educational toys)
  - Other (gift cards, subscriptions, services)

## Product Variations

Each product includes:
- **Name**: Real product name with unique identifier
- **Price**: Realistic pricing with slight variations (±10%)
- **Description**: Authentic product descriptions
- **Category**: Properly categorized
- **Stock**: Random stock levels (1-100 units)

## Authentication

The API script uses your provided JWT token:
```
Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YzFiYWJjZmI1MzFkZjE3YjFiMDNhZSIsImlhdCI6MTc1NzUyODIxOSwiZXhwIjoxNzYwMTIwMjE5fQ.7A2vmuRZ_eHR34Jq7et00Q2IJNATJZ9fyCGunXfT9ts
```

## Troubleshooting

1. **Server not running**: Make sure your backend is running on `http://localhost:5000`
2. **Authentication errors**: Check if your JWT token is still valid
3. **Network errors**: Verify your server is accessible
4. **Rate limiting**: The script includes delays to avoid overwhelming the server

## Expected Output

```
Creating 1000 products...
Progress: 50/1000 products created. Success: 50, Errors: 0
Progress: 100/1000 products created. Success: 100, Errors: 0
...
Progress: 1000/1000 products created. Success: 1000, Errors: 0

Completed! Successfully created: 1000 products
Errors: 0 products
```

## Alternative: Direct Database Seeding

If you prefer to seed directly to the database (bypassing API validation):

1. Make sure MongoDB is running
2. Update the MongoDB connection string in `seedProducts.js`
3. Run: `node seedProducts.js`

This method is faster but bypasses API validation and authentication.
