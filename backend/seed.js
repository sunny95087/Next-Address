const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Property = require('./models/Property');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/realestate_portal';

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB...');

    // Finds your existing Admin user (does NOT delete anything or create new users)
    const ownerAccount =
      (await User.findOne({ role: 'admin' })) || (await User.findOne());

    if (!ownerAccount) {
      console.error('❌ No user found in database. Please register an Admin account in the website first.');
      process.exit(1);
    }

    console.log(`Adding new properties under: ${ownerAccount.name} (${ownerAccount.email})`);

    const brandNewProperties = [
      {
        owner: ownerAccount._id,
        title: 'Skyline Penthouse 4BHK with Private Terrace',
        description: 'Ultra-luxury duplex penthouse with private rooftop garden, jacuzzi, modular Italian kitchen, and 3 covered parking slots.',
        price: 32000000,
        purpose: 'Sale',
        type: 'Apartment',
        city: 'Bengaluru',
        locality: 'Indiranagar',
        latitude: 12.9784,
        longitude: 77.6408,
        bhk: 4,
        areaSqft: 2950,
        imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
        status: 'approved'
      },
      {
        owner: ownerAccount._id,
        title: 'Riverfront 3BHK Cottage Villa in Rishikesh',
        description: 'Peaceful Himalayan foothill villa near Ganga riverfront with wooden interiors, balcony views, and private lawn.',
        price: 14500000,
        purpose: 'Sale',
        type: 'Villa',
        city: 'Rishikesh',
        locality: 'Tapovan',
        latitude: 30.1290,
        longitude: 78.3153,
        bhk: 3,
        areaSqft: 2200,
        imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
        status: 'approved'
      },
      {
        owner: ownerAccount._id,
        title: 'Fully Furnished 2BHK Apartment Near Roorkee Canal',
        description: 'Newly painted 2BHK apartment with AC, geyser, modular kitchen, and 24/7 security. Ideal for faculty and families.',
        price: 16000,
        purpose: 'Rent',
        type: 'Apartment',
        city: 'Roorkee',
        locality: 'Civil Lines',
        latitude: 29.8543,
        longitude: 77.8880,
        bhk: 2,
        areaSqft: 1050,
        imageUrl: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=800&q=80',
        status: 'approved'
      },
      {
        owner: ownerAccount._id,
        title: 'Tech Park Executive 1BHK Suite',
        description: 'Smart-home enabled 1BHK apartment with gym access, co-working lounge, and power backup.',
        price: 24000,
        purpose: 'Rent',
        type: 'Apartment',
        city: 'Hyderabad',
        locality: 'Gachibowli',
        latitude: 17.4401,
        longitude: 78.3489,
        bhk: 1,
        areaSqft: 720,
        imageUrl: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=800&q=80',
        status: 'approved'
      },
      {
        owner: ownerAccount._id,
        title: 'Corner Commercial Retail Shop in High-Street Mall',
        description: 'High-footfall ground-floor retail space suitable for cafe, bank branch, or flagship electronics store.',
        price: 21000000,
        purpose: 'Sale',
        type: 'Commercial',
        city: 'Noida',
        locality: 'Sector 18',
        latitude: 28.5708,
        longitude: 77.3261,
        bhk: 0,
        areaSqft: 1350,
        imageUrl: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80',
        status: 'approved'
      },
      {
        owner: ownerAccount._id,
        title: 'Gated Community Residential Plot Near Airport',
        description: 'Clear-title 2400 sq.ft plot with paved roads, street lighting, clubhouse access, and lush green parks.',
        price: 7200000,
        purpose: 'Sale',
        type: 'Plot',
        city: 'Lucknow',
        locality: 'Gomti Nagar Extension',
        latitude: 26.8206,
        longitude: 81.0124,
        bhk: 0,
        areaSqft: 2400,
        imageUrl: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80',
        status: 'approved'
      },
      {
        owner: ownerAccount._id,
        title: '3BHK Garden-Facing Apartment in Powai',
        description: 'Lake-view apartment with cross ventilation, children play area, swimming pool, and covered parking.',
        price: 78000,
        purpose: 'Rent',
        type: 'Apartment',
        city: 'Mumbai',
        locality: 'Powai',
        latitude: 19.1176,
        longitude: 72.9060,
        bhk: 3,
        areaSqft: 1520,
        imageUrl: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80',
        status: 'approved'
      },
      {
        owner: ownerAccount._id,
        title: 'Heritage Style 4BHK Courtyard Villa',
        description: 'Spacious independent villa blending traditional courtyard architecture with modern smart-home amenities.',
        price: 19500000,
        purpose: 'Sale',
        type: 'Villa',
        city: 'Jaipur',
        locality: 'Vaishali Nagar',
        latitude: 26.9114,
        longitude: 75.7446,
        bhk: 4,
        areaSqft: 2800,
        imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
        status: 'approved'
      },
      {
        owner: ownerAccount._id,
        title: 'Co-Working & IT Office Floor (40 Seats)',
        description: 'Plug-and-play commercial floor with fiber internet, biometric entry, server room, and cafeteria.',
        price: 110000,
        purpose: 'Rent',
        type: 'Commercial',
        city: 'Pune',
        locality: 'Kharadi',
        latitude: 18.5515,
        longitude: 73.9348,
        bhk: 0,
        areaSqft: 2600,
        imageUrl: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=800&q=80',
        status: 'approved'
      },
      {
        owner: ownerAccount._id,
        title: '2BHK Park-Facing Floor in South Delhi',
        description: 'Prime location builder floor with lift, reserved parking, and walking distance to market and metro.',
        price: 45000,
        purpose: 'Rent',
        type: 'Apartment',
        city: 'Delhi',
        locality: 'Saket',
        latitude: 28.5245,
        longitude: 77.2066,
        bhk: 2,
        areaSqft: 1150,
        imageUrl: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
        status: 'approved'
      },
      {
        owner: ownerAccount._id,
        title: 'Hill-View 3BHK Apartment in Mussoorie Road',
        description: 'Panoramic valley view apartment with wooden flooring, fireplace lounge, and gated security.',
        price: 11800000,
        purpose: 'Sale',
        type: 'Apartment',
        city: 'Dehradun',
        locality: 'Malsi',
        latitude: 30.3912,
        longitude: 78.0752,
        bhk: 3,
        areaSqft: 1700,
        imageUrl: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80',
        status: 'pending'
      },
      {
        owner: ownerAccount._id,
        title: 'Industrial & Warehouse Plot on NH-44',
        description: 'Wide-frontage commercial/industrial plot suitable for logistics hub or warehouse construction.',
        price: 13500000,
        purpose: 'Sale',
        type: 'Plot',
        city: 'Gurugram',
        locality: 'Manesar',
        latitude: 28.3593,
        longitude: 76.9366,
        bhk: 0,
        areaSqft: 4500,
        imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
        status: 'pending'
      }
    ];

    let addedCount = 0;
    for (const item of brandNewProperties) {
      const exists = await Property.findOne({ title: item.title });
      if (!exists) {
        await Property.create(item);
        addedCount++;
      }
    }

    console.log(`✅ Successfully added ${addedCount} new properties (all previous data preserved).`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();