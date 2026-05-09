const Pincode = require("../models/Pincode");
const bangalorePincodes = require("../data/pincodes");

const seedDatabase = async () => {
  try {
    const count = await Pincode.countDocuments();
    if (count === 0) {
      await Pincode.insertMany(bangalorePincodes);
      console.log(`✅ Seeded ${bangalorePincodes.length} Bangalore pincodes into DB`);
    } else {
      console.log(`ℹ️  DB already has ${count} pincode records, skipping seed`);
    }
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
  }
};

module.exports = seedDatabase;
