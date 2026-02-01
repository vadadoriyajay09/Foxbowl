// Products Data - Easy to edit
// Add or modify products here

import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import img4 from "../assets/4.jpg";
import img5 from "../assets/5.jpg";
import img6 from "../assets/6.jpg";
import img7 from "../assets/7.jpg";
import img100g from "../assets/100g Makhana.jpg";
import imgPouch from "../assets/71304400_PREMIUM-POUCH-MOCKUP-MODEL-1.png";

export const products = [
  {
    id: 1,
    slug: "simple-makhana",
    name: "Simple Makhana",
    description: "Pure and natural makhana, perfectly roasted for a healthy snack experience. Delicious roasted makhana that's perfectly crunchy and full of flavor. A healthy snack option for any time of day. 100% Organic and handpicked premium quality. Made with care and tradition.",
    short_description: "Pure and natural makhana, perfectly roasted for a healthy snack experience.",
    image: img1,
    price: "₹ 200",
    originalPrice: "₹ 250",
    images: [
      img1,
      img2,
      img3,
      img4,
      img5,
      img6,
      img7,
      img100g,
      imgPouch
    ],
    gallery: [
      img1,
      img2,
      img3,
      img4,
      img5,
      img6,
      img7,
      img100g,
      imgPouch
    ],
    fullDescription: "Delicious roasted makhana that's perfectly crunchy and full of flavor. A healthy snack option for any time of day. 100% Organic and handpicked premium quality. Made with care and tradition.",
    benefits: [
      "HYGIENIC - INCREASE HEALTH & STAMINA",
      "CHOLESTEROL FREE",
      "INCREASE IMMUNITY",
      "GLUTEN FREE"
    ],
    nutrition: [
      { label: "Protein", value: "14.2g" },
      { label: "Fiber", value: "8.8g" },
      { label: "Energy", value: "396 kcal" },
      { label: "Calcium", value: "58.2mg" }
    ],
    tagline: "हर दाने में माँ का प्यार",
    organic: true,
    reviews: [
      { rating: 5, comment: "Excellent product!" },
      { rating: 5, comment: "Very tasty and healthy" },
      { rating: 4, comment: "Good quality" }
    ],
    amazonUrl: "https://www.amazon.in",
    flipkartUrl: "https://www.flipkart.com"
  },
];

