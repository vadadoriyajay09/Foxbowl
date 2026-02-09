// @ts-ignore - Vite handles image imports at runtime
// Common images for both products
import commonImage1 from "../assets/product/comanimage_for_all_producat/221029255_5265ea37-09d2-48b2-8499-dc7831de0978ss.png";
// @ts-ignore
import commonImage2 from "../assets/product/comanimage_for_all_producat/6.jpg";

// 200g product images
// @ts-ignore
import product200gMain from "../assets/product/200g/1-Ca9J8Pji.jpg";
// @ts-ignore
import product200g1 from "../assets/product/200g/1.jpg";
// @ts-ignore
import product200g2 from "../assets/product/200g/2.jpg";
// @ts-ignore
import product200g3 from "../assets/product/200g/3.jpg";
// @ts-ignore
import product200g4 from "../assets/product/200g/4.jpg";
// @ts-ignore
import product200g5 from "../assets/product/200g/5.jpg";
// @ts-ignore
import product200g7 from "../assets/product/200g/7.jpg";

// 100g product images
// @ts-ignore
import product100g1 from "../assets/product/100g/1.jpeg";
// @ts-ignore
import product100g2 from "../assets/product/100g/2.jpeg";
// @ts-ignore
import product100g3 from "../assets/product/100g/3.jpeg";
// @ts-ignore
import product100g4 from "../assets/product/100g/4.jpeg";
// @ts-ignore
import product100g5 from "../assets/product/100g/5.jpeg";
// @ts-ignore
import product100g6 from "../assets/product/100g/6.jpeg";
// @ts-ignore
import product100g7 from "../assets/product/100g/7.jpeg";

export interface Product {
  id: string;
  name: string;
  // subtitle: string;
  description: string;
  fullDescription?: string;
  image: string;
  gallery?: string[];
  bgColor: string;
  amazonUrl: string;
  flipkartUrl: string;
  benefits?: string[];
  nutrition?: { label: string; value: string }[];
  ingredients?: string;
  weight?: string;
  storage?: string;
  tagline?: string;
  origin?: string;
}

export const products: Product[] = [
  {
    id: "roasted-makhana-200g",
    name: "Classic Makhana & Cheese Maniya Masala Makhana",
    description: "The purest form of snacking. Our Classic Makhana is slow-roasted to perfection and seasoned with just a pinch of Himalayan Pink Salt to bring out the natural nutty flavor.",
    fullDescription: "Delicious roasted makhana that's perfectly crunchy and full of flavor. A healthy snack option for any time of day. 100% Organic and handpicked premium quality. Made with care and tradition. Each batch is carefully selected, roasted to perfection, and packed with care to ensure you receive only the finest quality makhana.",
    image: product200gMain,
    gallery: [
      product200gMain,
      product200g2,
      product200g3,
      product200g4,
      product200g5,
      product200g7,
      commonImage2,
    ],
    bgColor: "bg-[#e3cba8]/20",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    weight: "200g",
    ingredients: "100% Organic Makhana (Fox Nuts), Himalayan Pink Salt",
    storage: "Store in a cool, dry place. Keep away from direct sunlight. Once opened, consume within 30 days for best quality.",
    tagline: "हर दाने में माँ का प्यार",
    origin: "India",
    benefits: [
      "HYGIENIC - INCREASE HEALTH & STAMINA",
      "CHOLESTEROL FREE",
      "INCREASE IMMUNITY",
      "GLUTEN FREE",
      "RICH IN PROTEIN & FIBER",
      "LOW CALORIE SNACK"
    ],
    nutrition: [
      { label: "Protein", value: "14.2g per 100g" },
      { label: "Fiber", value: "8.8g per 100g" },
      { label: "Energy", value: "396 kcal per 100g" },
      { label: "Calcium", value: "58.2mg per 100g" },
      { label: "Iron", value: "1.4mg per 100g" },
      { label: "Magnesium", value: "210mg per 100g" }
    ]
  },
  {
    id: "roasted-makhana-100g",
    name: "Classic Makhana & Cheese Maniya Masala Makhana",
    description: "The purest form of snacking. Our Classic Makhana is slow-roasted to perfection and seasoned with just a pinch of Himalayan Pink Salt to bring out the natural nutty flavor.",
    fullDescription: "Delicious roasted makhana that's perfectly crunchy and full of flavor. A healthy snack option for any time of day. 100% Organic and handpicked premium quality. Made with care and tradition. Each batch is carefully selected, roasted to perfection, and packed with care to ensure you receive only the finest quality makhana.",
    image: product100g1,
    gallery: [
      product100g1,
      product100g2,
      product100g3,
      product100g4,
      product100g5,
      product100g6,
      product100g7,
    ],
    bgColor: "bg-[#e3cba8]/20",
    amazonUrl: "https://amazon.com",
    flipkartUrl: "https://flipkart.com",
    weight: "100g",
    ingredients: "100% Organic Makhana (Fox Nuts), Himalayan Pink Salt",
    storage: "Store in a cool, dry place. Keep away from direct sunlight. Once opened, consume within 30 days for best quality.",
    tagline: "हर दाने में माँ का प्यार",
    origin: "India",
    benefits: [
      "HYGIENIC - INCREASE HEALTH & STAMINA",
      "CHOLESTEROL FREE",
      "INCREASE IMMUNITY",
      "GLUTEN FREE",
      "RICH IN PROTEIN & FIBER",
      "LOW CALORIE SNACK"
    ],
    nutrition: [
      { label: "Protein", value: "14.2g per 100g" },
      { label: "Fiber", value: "8.8g per 100g" },
      { label: "Energy", value: "396 kcal per 100g" },
      { label: "Calcium", value: "58.2mg per 100g" },
      { label: "Iron", value: "1.4mg per 100g" },
      { label: "Magnesium", value: "210mg per 100g" }
    ]
  },
];
