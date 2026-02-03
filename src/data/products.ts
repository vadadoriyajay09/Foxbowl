// @ts-ignore - Vite handles image imports at runtime
import roastedMakhanaImage from "../assets/1-Ca9J8Pji.jpg";
// @ts-ignore
import product1 from "../assets/product/1.jpg";
// @ts-ignore
import product2 from "../assets/product/2.jpg";
// @ts-ignore
import product3 from "../assets/product/3.jpg";
// @ts-ignore
import product4 from "../assets/product/4.jpg";
// @ts-ignore
import product5 from "../assets/product/5.jpg";
// @ts-ignore
import product6 from "../assets/product/6.jpg";
// @ts-ignore
import product7 from "../assets/product/7.jpg";
// @ts-ignore
import product100g from "../assets/product/100g Makhana.jpg";
// @ts-ignore
import productPouch from "../assets/product/71304400_PREMIUM-POUCH-MOCKUP-MODEL-1.png";
// @ts-ignore
import productImg1 from "../assets/product/21029255_5265ea37-09d2-48b2-8499-dc7831de0978.png";
// @ts-ignore
import productImg2 from "../assets/product/221029255_5265ea37-09d2-48b2-8499-dc7831de0978.png";
// @ts-ignore
import productImg3 from "../assets/product/221029255_5265ea37-09d2-48b2-8499-dc7831de0978ss.png";

export interface Product {
  id: string;
  name: string;
  subtitle: string;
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
    id: "roasted-makhana",
    name: "Classic Roasted Makhana",
    subtitle: "Himalayan Pink Salt",
    description: "The purest form of snacking. Our Classic Makhana is slow-roasted to perfection and seasoned with just a pinch of Himalayan Pink Salt to bring out the natural nutty flavor.",
    fullDescription: "Delicious roasted makhana that's perfectly crunchy and full of flavor. A healthy snack option for any time of day. 100% Organic and handpicked premium quality. Made with care and tradition. Each batch is carefully selected, roasted to perfection, and packed with care to ensure you receive only the finest quality makhana.",
    image: roastedMakhanaImage,
    gallery: [
      product1,
      product2,
      product3,
      product4,
      product5,
      product6,
      product7,
      product100g,
      productPouch,
      productImg1,
      productImg2,
      productImg3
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
];
