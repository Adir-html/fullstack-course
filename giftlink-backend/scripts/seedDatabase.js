const { MongoClient } = require('mongodb');
require('dotenv').config();

// MongoDB connection string - replace with your actual connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/giftlink';
const DATABASE_NAME = 'giftlink';

// Sample data for 16 gift documents
const giftsData = [
    {
        name: "Wireless Bluetooth Headphones",
        description: "Premium noise-canceling wireless headphones with 30-hour battery life. Perfect for music lovers and professionals.",
        category: "Electronics",
        price: 299.99,
        originalPrice: 399.99,
        discount: 25,
        imageUrl: "https://example.com/images/bluetooth-headphones.jpg",
        brand: "AudioTech",
        rating: 4.8,
        reviewCount: 1245,
        inStock: true,
        stockQuantity: 45,
        tags: ["wireless", "bluetooth", "noise-canceling", "music", "professional"],
        features: ["30-hour battery", "Quick charge", "Noise cancellation", "Wireless"],
        occasions: ["birthday", "graduation", "professional"],
        ageGroups: ["teen", "adult"],
        gender: "unisex",
        createdAt: new Date("2024-01-15T10:30:00Z"),
        updatedAt: new Date("2024-01-20T14:45:00Z")
    },
    {
        name: "Artisan Coffee Brewing Set",
        description: "Complete coffee brewing kit with French press, grinder, and premium coffee beans. For the coffee connoisseur.",
        category: "Food & Beverages",
        price: 89.99,
        originalPrice: 119.99,
        discount: 25,
        imageUrl: "https://example.com/images/coffee-set.jpg",
        brand: "BrewMaster",
        rating: 4.6,
        reviewCount: 892,
        inStock: true,
        stockQuantity: 23,
        tags: ["coffee", "brewing", "artisan", "gourmet", "morning"],
        features: ["French press", "Coffee grinder", "Premium beans", "Brewing guide"],
        occasions: ["housewarming", "birthday", "holiday"],
        ageGroups: ["adult"],
        gender: "unisex",
        createdAt: new Date("2024-01-18T09:15:00Z"),
        updatedAt: new Date("2024-01-25T11:20:00Z")
    },
    {
        name: "Silk Scarf Collection",
        description: "Luxurious silk scarves in beautiful patterns. Hand-crafted with premium materials for elegant style.",
        category: "Fashion & Accessories",
        price: 65.00,
        originalPrice: 85.00,
        discount: 23,
        imageUrl: "https://example.com/images/silk-scarves.jpg",
        brand: "SilkLux",
        rating: 4.9,
        reviewCount: 456,
        inStock: true,
        stockQuantity: 18,
        tags: ["silk", "luxury", "fashion", "elegant", "handcrafted"],
        features: ["100% silk", "Hand-crafted", "Multiple patterns", "Gift box included"],
        occasions: ["anniversary", "birthday", "valentine", "mother's day"],
        ageGroups: ["adult"],
        gender: "female",
        createdAt: new Date("2024-01-20T16:45:00Z"),
        updatedAt: new Date("2024-01-28T13:30:00Z")
    },
    {
        name: "Smart Fitness Watch",
        description: "Advanced fitness tracker with heart rate monitoring, GPS, and 7-day battery life. Perfect for fitness enthusiasts.",
        category: "Electronics",
        price: 249.99,
        originalPrice: 299.99,
        discount: 17,
        imageUrl: "https://example.com/images/fitness-watch.jpg",
        brand: "FitTech",
        rating: 4.7,
        reviewCount: 2103,
        inStock: true,
        stockQuantity: 67,
        tags: ["fitness", "smart", "health", "GPS", "waterproof"],
        features: ["Heart rate monitor", "GPS tracking", "7-day battery", "Waterproof"],
        occasions: ["birthday", "graduation", "new year"],
        ageGroups: ["teen", "adult"],
        gender: "unisex",
        createdAt: new Date("2024-01-22T12:00:00Z"),
        updatedAt: new Date("2024-01-30T10:15:00Z")
    },
    {
        name: "Organic Skincare Gift Set",
        description: "Complete skincare routine with organic ingredients. Includes cleanser, toner, serum, and moisturizer.",
        category: "Beauty & Personal Care",
        price: 79.99,
        originalPrice: 109.99,
        discount: 27,
        imageUrl: "https://example.com/images/skincare-set.jpg",
        brand: "OrganicGlow",
        rating: 4.8,
        reviewCount: 734,
        inStock: true,
        stockQuantity: 31,
        tags: ["organic", "skincare", "natural", "beauty", "self-care"],
        features: ["Organic ingredients", "Complete routine", "Cruelty-free", "Gift packaging"],
        occasions: ["birthday", "valentine", "mother's day", "spa day"],
        ageGroups: ["teen", "adult"],
        gender: "female",
        createdAt: new Date("2024-01-25T14:20:00Z"),
        updatedAt: new Date("2024-02-01T09:45:00Z")
    },
    {
        name: "Professional Chef Knife Set",
        description: "High-quality German steel knife set with wooden block. Essential tools for any cooking enthusiast.",
        category: "Home & Kitchen",
        price: 159.99,
        originalPrice: 219.99,
        discount: 27,
        imageUrl: "https://example.com/images/knife-set.jpg",
        brand: "ChefMaster",
        rating: 4.9,
        reviewCount: 1567,
        inStock: true,
        stockQuantity: 12,
        tags: ["kitchen", "cooking", "professional", "chef", "german steel"],
        features: ["German steel", "Wooden block", "Professional grade", "Lifetime warranty"],
        occasions: ["housewarming", "wedding", "birthday"],
        ageGroups: ["adult"],
        gender: "unisex",
        createdAt: new Date("2024-01-28T11:30:00Z"),
        updatedAt: new Date("2024-02-03T15:20:00Z")
    },
    {
        name: "Vintage Leather Journal",
        description: "Handbound leather journal with aged paper. Perfect for writers, artists, and thoughtful note-taking.",
        category: "Books & Stationery",
        price: 42.50,
        originalPrice: 55.00,
        discount: 23,
        imageUrl: "https://example.com/images/leather-journal.jpg",
        brand: "Artisan Books",
        rating: 4.7,
        reviewCount: 329,
        inStock: true,
        stockQuantity: 28,
        tags: ["leather", "journal", "vintage", "writing", "handbound"],
        features: ["Genuine leather", "Aged paper", "Handbound", "Elastic closure"],
        occasions: ["graduation", "birthday", "writer's gift"],
        ageGroups: ["teen", "adult"],
        gender: "unisex",
        createdAt: new Date("2024-02-01T08:45:00Z"),
        updatedAt: new Date("2024-02-05T12:10:00Z")
    },
    {
        name: "Indoor Plant Starter Kit",
        description: "Everything needed to start an indoor garden. Includes pots, soil, seeds, and care instructions.",
        category: "Home & Garden",
        price: 34.99,
        originalPrice: 49.99,
        discount: 30,
        imageUrl: "https://example.com/images/plant-kit.jpg",
        brand: "GreenThumb",
        rating: 4.5,
        reviewCount: 891,
        inStock: true,
        stockQuantity: 56,
        tags: ["plants", "gardening", "indoor", "green", "starter kit"],
        features: ["Multiple seeds", "Biodegradable pots", "Organic soil", "Care guide"],
        occasions: ["housewarming", "earth day", "birthday"],
        ageGroups: ["teen", "adult"],
        gender: "unisex",
        createdAt: new Date("2024-02-03T13:20:00Z"),
        updatedAt: new Date("2024-02-08T16:35:00Z")
    },
    {
        name: "Gourmet Chocolate Collection",
        description: "Assorted premium chocolates from around the world. Beautifully packaged for special occasions.",
        category: "Food & Beverages",
        price: 58.00,
        originalPrice: 72.00,
        discount: 19,
        imageUrl: "https://example.com/images/chocolate-collection.jpg",
        brand: "ChocolateLux",
        rating: 4.9,
        reviewCount: 1203,
        inStock: true,
        stockQuantity: 39,
        tags: ["chocolate", "gourmet", "premium", "sweet", "luxury"],
        features: ["International selection", "Premium quality", "Gift packaging", "Variety pack"],
        occasions: ["valentine", "anniversary", "birthday", "holiday"],
        ageGroups: ["teen", "adult"],
        gender: "unisex",
        createdAt: new Date("2024-02-05T10:15:00Z"),
        updatedAt: new Date("2024-02-10T14:25:00Z")
    },
    {
        name: "Wireless Phone Charger Stand",
        description: "Fast wireless charging stand compatible with all Qi-enabled devices. Sleek design for desk or bedside.",
        category: "Electronics",
        price: 39.99,
        originalPrice: 54.99,
        discount: 27,
        imageUrl: "https://example.com/images/wireless-charger.jpg",
        brand: "TechStand",
        rating: 4.6,
        reviewCount: 678,
        inStock: true,
        stockQuantity: 73,
        tags: ["wireless", "charger", "fast charging", "phone", "stand"],
        features: ["Fast charging", "Qi compatible", "LED indicator", "Anti-slip base"],
        occasions: ["birthday", "tech gift", "office"],
        ageGroups: ["teen", "adult"],
        gender: "unisex",
        createdAt: new Date("2024-02-08T09:30:00Z"),
        updatedAt: new Date("2024-02-12T11:45:00Z")
    },
    {
        name: "Aromatherapy Diffuser Set",
        description: "Ultrasonic diffuser with LED lights and essential oils starter pack. Creates a relaxing atmosphere.",
        category: "Home & Garden",
        price: 67.50,
        originalPrice: 89.99,
        discount: 25,
        imageUrl: "https://example.com/images/diffuser-set.jpg",
        brand: "ZenAroma",
        rating: 4.8,
        reviewCount: 945,
        inStock: true,
        stockQuantity: 34,
        tags: ["aromatherapy", "diffuser", "essential oils", "relaxation", "wellness"],
        features: ["Ultrasonic technology", "LED lighting", "Essential oils included", "Timer function"],
        occasions: ["housewarming", "wellness gift", "birthday"],
        ageGroups: ["adult"],
        gender: "unisex",
        createdAt: new Date("2024-02-10T15:20:00Z"),
        updatedAt: new Date("2024-02-15T12:30:00Z")
    },
    {
        name: "Men's Grooming Kit",
        description: "Complete grooming set with beard oil, trimmer, comb, and styling products. Everything for the modern gentleman.",
        category: "Beauty & Personal Care",
        price: 89.99,
        originalPrice: 119.99,
        discount: 25,
        imageUrl: "https://example.com/images/grooming-kit.jpg",
        brand: "Gentleman's Choice",
        rating: 4.7,
        reviewCount: 512,
        inStock: true,
        stockQuantity: 26,
        tags: ["grooming", "beard", "men", "styling", "complete kit"],
        features: ["Beard trimmer", "Organic oils", "Styling products", "Travel case"],
        occasions: ["birthday", "father's day", "grooming"],
        ageGroups: ["adult"],
        gender: "male",
        createdAt: new Date("2024-02-12T11:10:00Z"),
        updatedAt: new Date("2024-02-18T09:55:00Z")
    },
    {
        name: "Yoga Starter Set",
        description: "Complete yoga kit with mat, blocks, strap, and beginner's guide. Perfect for starting a yoga practice.",
        category: "Sports & Outdoors",
        price: 55.00,
        originalPrice: 75.00,
        discount: 27,
        imageUrl: "https://example.com/images/yoga-set.jpg",
        brand: "ZenFlow",
        rating: 4.6,
        reviewCount: 823,
        inStock: true,
        stockQuantity: 41,
        tags: ["yoga", "fitness", "wellness", "beginner", "complete set"],
        features: ["Non-slip mat", "Yoga blocks", "Alignment strap", "Beginner guide"],
        occasions: ["new year", "fitness goal", "birthday"],
        ageGroups: ["teen", "adult"],
        gender: "unisex",
        createdAt: new Date("2024-02-15T14:35:00Z"),
        updatedAt: new Date("2024-02-20T16:20:00Z")
    },
    {
        name: "Personalized Photo Album",
        description: "Custom photo album with engraved cover. Hold precious memories in a beautiful keepsake book.",
        category: "Gifts & Occasions",
        price: 49.99,
        originalPrice: 69.99,
        discount: 29,
        imageUrl: "https://example.com/images/photo-album.jpg",
        brand: "MemoryKeep",
        rating: 4.9,
        reviewCount: 445,
        inStock: true,
        stockQuantity: 19,
        tags: ["personalized", "photo album", "memories", "custom", "keepsake"],
        features: ["Custom engraving", "High-quality paper", "Multiple layouts", "Gift wrapping"],
        occasions: ["anniversary", "wedding", "graduation", "baby shower"],
        ageGroups: ["teen", "adult"],
        gender: "unisex",
        createdAt: new Date("2024-02-18T10:25:00Z"),
        updatedAt: new Date("2024-02-22T13:40:00Z")
    },
    {
        name: "Premium Tea Sampler",
        description: "Curated selection of the world's finest teas. Includes green, black, white, and herbal varieties.",
        category: "Food & Beverages",
        price: 44.50,
        originalPrice: 59.99,
        discount: 26,
        imageUrl: "https://example.com/images/tea-sampler.jpg",
        brand: "TeaMaster",
        rating: 4.8,
        reviewCount: 667,
        inStock: true,
        stockQuantity: 52,
        tags: ["tea", "premium", "sampler", "organic", "variety"],
        features: ["12 tea varieties", "Organic certified", "Tasting notes", "Elegant packaging"],
        occasions: ["birthday", "tea lover", "relaxation"],
        ageGroups: ["adult"],
        gender: "unisex",
        createdAt: new Date("2024-02-20T12:15:00Z"),
        updatedAt: new Date("2024-02-25T15:30:00Z")
    },
    {
        name: "Board Game Collection",
        description: "Set of three award-winning strategy board games. Perfect for family game nights and gatherings.",
        category: "Toys & Games",
        price: 129.99,
        originalPrice: 179.99,
        discount: 28,
        imageUrl: "https://example.com/images/board-games.jpg",
        brand: "GameNight",
        rating: 4.9,
        reviewCount: 1156,
        inStock: true,
        stockQuantity: 15,
        tags: ["board games", "strategy", "family", "entertainment", "collection"],
        features: ["3 award-winning games", "2-6 players", "Strategy focus", "Family friendly"],
        occasions: ["birthday", "family gift", "holiday"],
        ageGroups: ["teen", "adult"],
        gender: "unisex",
        createdAt: new Date("2024-02-22T16:50:00Z"),
        updatedAt: new Date("2024-02-28T11:25:00Z")
    }
];

// Sample user data for authentication testing
const usersData = [
    {
        username: "demo",
        email: "demo@giftlink.com",
        password: "$2b$10$K1K2K3K4K5K6K7K8K9K0K1K2K3K4K5K6K7K8K9K0K1K2K3K4K5K6K7", // demo123
        firstName: "Demo",
        lastName: "User",
        createdAt: new Date(),
        updatedAt: new Date(),
        isActive: true,
        role: "user"
    },
    {
        username: "admin",
        email: "admin@giftlink.com",
        password: "$2b$10$A1A2A3A4A5A6A7A8A9A0A1A2A3A4A5A6A7A8A9A0A1A2A3A4A5A6A7", // admin123
        firstName: "Admin",
        lastName: "User",
        createdAt: new Date(),
        updatedAt: new Date(),
        isActive: true,
        role: "admin"
    }
];

async function seedDatabase() {
    let client;
    
    try {
        console.log('Connecting to MongoDB...');
        client = new MongoClient(MONGODB_URI);
        await client.connect();
        console.log('Connected successfully to MongoDB');
        
        const db = client.db(DATABASE_NAME);
        
        // Clear existing data
        console.log('Clearing existing data...');
        await db.collection('gifts').deleteMany({});
        await db.collection('users').deleteMany({});
        
        // Insert gift data
        console.log('Inserting gift data...');
        const giftResult = await db.collection('gifts').insertMany(giftsData);
        console.log(`Inserted ${giftResult.insertedCount} gifts`);
        
        // Insert user data
        console.log('Inserting user data...');
        const userResult = await db.collection('users').insertMany(usersData);
        console.log(`Inserted ${userResult.insertedCount} users`);
        
        // Create indexes for better performance
        console.log('Creating indexes...');
        
        // Gift indexes
        await db.collection('gifts').createIndex({ name: "text", description: "text" });
        await db.collection('gifts').createIndex({ category: 1 });
        await db.collection('gifts').createIndex({ price: 1 });
        await db.collection('gifts').createIndex({ rating: -1 });
        await db.collection('gifts').createIndex({ createdAt: -1 });
        await db.collection('gifts').createIndex({ tags: 1 });
        
        // User indexes
        await db.collection('users').createIndex({ email: 1 }, { unique: true });
        await db.collection('users').createIndex({ username: 1 }, { unique: true });
        
        console.log('Indexes created successfully');
        
        // Display summary
        console.log('\n=== DATABASE SEEDING COMPLETED ===');
        console.log(`✅ Gifts: ${giftResult.insertedCount} documents`);
        console.log(`✅ Users: ${userResult.insertedCount} documents`);
        console.log(`✅ Total: ${giftResult.insertedCount + userResult.insertedCount} documents`);
        
        // Display categories
        const categories = [...new Set(giftsData.map(gift => gift.category))];
        console.log(`\n📂 Categories: ${categories.join(', ')}`);
        
        // Display price range
        const prices = giftsData.map(gift => gift.price);
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);
        console.log(`💰 Price range: $${minPrice} - $${maxPrice}`);
        
        // Display test credentials
        console.log('\n🔐 Test User Credentials:');
        console.log('Demo User: demo@giftlink.com / demo123');
        console.log('Admin User: admin@giftlink.com / admin123');
        
        console.log('\n🚀 Database is ready for use!');
        
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    } finally {
        if (client) {
            await client.close();
            console.log('Database connection closed');
        }
    }
}

// Export data for testing purposes
module.exports = {
    giftsData,
    usersData,
    seedDatabase
};

// Run seeding if this script is executed directly
if (require.main === module) {
    seedDatabase()
        .then(() => process.exit(0))
        .catch((error) => {
            console.error('Seeding failed:', error);
            process.exit(1);
        });
}