const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => {
    console.error("Connection Error:", err);
    process.exit(1);
  });

const products = [

  // ---------------- SKINCARE ----------------
  { name: "Acne Defence Face Wash", category: "skincare", price: 1200, image: "acne_defence_face_wash.jpeg" },
  { name: "Activated Charcoal Face Wash", category: "skincare", price: 1300, image: "activated_charcoal_face_wash.jpeg" },
  { name: "Hydrating Aloe Vera Face Wash", category: "skincare", price: 1200, image: "aloe_vera_face_wash.jpeg" },
  { name: "Bevel", category: "men", price: 1500, image: "Bevel.jpeg" },
  { name: "Blush", category: "makeup", price: 1300, image: "blush.jpeg" },
  { name: "Body Care", category: "skincare", price: 1000, image: "body_care.jpeg" },
  { name: "Cerave Acne Cleanser", category: "skincare", price: 1300, image: "cerave_acne_cleanser.jpeg" },
  { name: "Cetaphil Gentle Cleanser", category: "men", price: 1200, image: "cetaphil_gentle_cleanser.jpeg" },
  { name: "Charcoal Mask", category: "men", price: 1500, image: "charcoal_mask.jpeg" },
  { name: "Clarins Men Gel", category: "men", price: 1700, image: "clarins_men_gel.jpeg" },
  { name: "Cleanser", category: "skincare", price: 1200, image: "cleanser.jpeg" },
  { name: "Concealer", category: "makeup", price: 1800, image: "concealer.jpeg" },
  { name: "Cream", category: "skincare", price: 1100, image: "cream.jpeg" },
  { name: "Daily Essential Moisturizer", category: "men", price: 1600, image: "daily_essential_moisturizer.jpeg" },
  { name: "Day Cream", category: "skincare", price: 1100, image: "day_cream.jpeg" },
  { name: "Exfoliators", category: "skincare", price: 1500, image: "exfoliators.jpeg" },
  { name: "Eye Cream", category: "skincare", price: 1400, image: "eye_cream.jpeg" },
  { name: "Eye Cream Men", category: "men", price: 1400, image: "eye_cream_men.jpeg" },
  { name: "Eye Serums", category: "skincare", price: 1400, image: "eye_serums.jpeg" },
  { name: "Eyeliner", category: "makeup", price: 1400, image: "eyeliner.jpeg" },
  { name: "Eyeshadow Palettes", category: "makeup", price: 2200, image: "eyeshadow_palettes.jpeg" },
  { name: "Fantastic Face Wash", category: "men", price: 1200, image: "fantastic_face_wash.jpeg" },
  { name: "Foundation", category: "makeup", price: 2000, image: "foundation.jpeg" },
  { name: "Gel", category: "skincare", price: 1000, image: "gel.jpeg" },
  { name: "Highlighters", category: "makeup", price: 1800, image: "highlighters.jpeg" },
  
  { name: "Lip Balm", category: "skincare", price: 700, image: "lip_balm.jpeg" },
  { name: "Lipstick", category: "makeup", price: 1200, image: "lipstick.jpeg" },
  { name: "Mascara", category: "makeup", price: 1500, image: "mascara.jpeg" },
  { name: "Masque", category: "skincare", price: 1800, image: "masque.jpeg" },
  { name: "Men Beard Oil", category: "men", price: 1500, image: "men-beard-oil.jpeg" },
  { name: "Niacinamide Serum", category: "skincare", price: 1900, image: "niacinamide_serum.jpeg" },
  { name: "Night Cream", category: "skincare", price: 1100, image: "night_cream.jpeg" },
  { name: "Oil", category: "skincare", price: 1300, image: "oil.jpeg" },
  { name: "Primer", category: "makeup", price: 1500, image: "primer.jpeg" },
  { name: "Retinol Face Serum", category: "skincare", price: 2000, image: "retinol_face_serum.jpeg" },
  { name: "Retinol Night Cream", category: "skincare", price: 2100, image: "retinol_night_cream.jpeg" },
  { name: "Serum", category: "skincare", price: 1500, image: "serum.jpeg" },
  { name: "Setting Powders", category: "makeup", price: 1600, image: "setting_powders.jpeg" },
  { name: "Shaving Balm", category: "men", price: 1600, image: "shaving_balm.jpeg" },
  { name: "Sugar Strawberry Face Wash", category: "skincare", price: 1200, image: "sugar_strawberry_face_wash.jpeg" },
  { name: "Sunscreen", category: "skincare", price: 1300, image: "sunscreen.jpeg" },
  { name: "Tea Tree Face Wash", category: "men", price: 1300, image: "tea_tree_face_wash.jpeg" },
  { name: "Toner", category: "skincare", price: 900, image: "toner.jpeg" }

];

const seedData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("✅ All Products Inserted Successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error inserting products:", error);
    process.exit(1);
  }
};

seedData();