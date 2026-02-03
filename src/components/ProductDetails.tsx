import React, { useEffect, useState } from "react";
import { Link, useRoute } from "wouter";
import { products } from "../data/products";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ArrowLeft, Star, ExternalLink, CheckCircle2, Leaf, Package, Info, Heart, Shield, Clock, UtensilsCrossed, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export function ProductDetails() {
  const [match, params] = useRoute("/product/:id");
  const productId = params?.id;
  const product = products.find((p) => p.id === productId);
  const [selectedImage, setSelectedImage] = useState(0);
  const galleryImages = product?.gallery || [product?.image].filter(Boolean) as string[];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fbf2e7] flex-col gap-4">
        <h2 className="text-2xl font-bold text-[#4e2f1b]">Product not found</h2>
        <Link href="/">
          <button className="text-[#df6f29] underline hover:text-[#c65e1e]">Back to Home</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fbf2e7] font-['Golos_Text']">
      <Navbar />
      
      <main className="pt-32 pb-20">
        {/* Back Button */}
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <Link href="/">
            <motion.button 
              whileHover={{ x: -5 }}
              className="flex items-center gap-2 text-[#8c8379] hover:text-[#4e2f1b] transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Back to Products</span>
            </motion.button>
          </Link>
        </div>

        {/* Hero Section - Full Width Image Gallery & Product Info */}
        <section className="max-w-7xl mx-auto px-6 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-[30px] p-8 md:p-16 shadow-xl"
          >
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Image Gallery */}
              <div className="space-y-6">
                {/* Main Image */}
                <div className="relative rounded-[24px] overflow-hidden bg-gradient-to-br from-[#fbf2e7] to-[#e3cba8]/30 aspect-square group">
                  <motion.img 
                    key={selectedImage}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    src={galleryImages[selectedImage]} 
                    alt={`${product.name} - Image ${selectedImage + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Thumbnail Gallery */}
                {galleryImages.length > 1 && (
                  <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                    {galleryImages.slice(0, 12).map((img, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedImage(index)}
                        className={`relative rounded-xl overflow-hidden aspect-square border-2 transition-all ${
                          selectedImage === index 
                            ? 'border-[#df6f29] ring-2 ring-[#df6f29]/30 shadow-md' 
                            : 'border-transparent hover:border-gray-300'
                        }`}
                      >
                        <img 
                          src={img} 
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Information */}
              <div className="flex flex-col justify-center">
                {/* Tagline */}
                {product.tagline && (
                  <p className="text-[#df6f29] text-lg font-medium mb-4 italic">
                    {product.tagline}
                  </p>
                )}

                {/* Title */}
                <h1 className="font-['Lexend'] text-[#4e2f1b] text-4xl md:text-5xl font-bold mb-3 leading-tight">
                  {product.name}
                </h1>
                
                <p className="text-[#df6f29] text-xl font-semibold mb-6">
                  {product.subtitle}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center text-yellow-400 gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} fill="currentColor" size={18} />
                    ))}
                  </div>
                  <span className="text-gray-500 text-sm">(120+ Reviews)</span>
                  <span className="bg-[#e8f5e9] text-[#1f683e] px-3 py-1 rounded-full text-xs font-bold uppercase">
                    In Stock
                  </span>
                </div>

                {/* Description */}
                <p className="text-[#664d3a] leading-relaxed text-lg mb-8">
                  {product.fullDescription || product.description}
                </p>

                {/* Quick Info */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {product.weight && (
                    <div className="flex items-center gap-3 text-[#664d3a] bg-[#fbf2e7] p-4 rounded-xl">
                      <Package size={22} className="text-[#df6f29]" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Weight</p>
                        <p className="font-semibold">{product.weight}</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-3 text-[#664d3a] bg-[#fbf2e7] p-4 rounded-xl">
                    <Leaf size={22} className="text-[#df6f29]" />
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Certification</p>
                      <p className="font-semibold">100% Organic</p>
                    </div>
                  </div>
                </div>

                {/* Marketplace Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href={product.amazonUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1"
                  >
                    <motion.button 
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-[#FF9900] hover:bg-[#E88900] text-white font-semibold py-4 px-8 rounded-full flex items-center justify-center gap-2 transition-all shadow-lg"
                    >
                      <ExternalLink size={20} />
                      Buy on Amazon
                    </motion.button>
                  </a>
                  <a 
                    href={product.flipkartUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1"
                  >
                    <motion.button 
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-[#2874F0] hover:bg-[#1E5FCC] text-white font-semibold py-4 px-8 rounded-full flex items-center justify-center gap-2 transition-all shadow-lg"
                    >
                      <ExternalLink size={20} />
                      Buy on Flipkart
                    </motion.button>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Product Story / Overview Section */}
        <section className="max-w-7xl mx-auto px-6 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-[30px] p-8 md:p-16 shadow-xl"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-['Lexend'] text-[#4e2f1b] text-3xl md:text-4xl font-bold mb-6">
                  Our Story
                </h2>
                <p className="text-[#664d3a] leading-relaxed text-lg mb-4">
                  At FoxBowl, we believe that healthy snacking should never compromise on taste. Our Classic Roasted Makhana represents years of tradition, carefully preserved and enhanced with modern quality standards.
                </p>
                <p className="text-[#664d3a] leading-relaxed text-lg mb-4">
                  Each makhana is handpicked from the finest farms, ensuring only the best quality reaches your table. We use traditional roasting methods combined with Himalayan Pink Salt, creating a snack that's both nutritious and delicious.
                </p>
                <p className="text-[#664d3a] leading-relaxed text-lg">
                  Our commitment to purity means no artificial preservatives, no added colors, and no compromise on quality. Every bite delivers the authentic taste of premium makhana, just as nature intended.
                </p>
              </div>
              <div className="relative rounded-[24px] overflow-hidden aspect-square">
                <motion.img 
                  src={galleryImages[2] || galleryImages[0]} 
                  alt="Premium Makhana"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* Key Benefits Section */}
        {product.benefits && product.benefits.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-[30px] p-8 md:p-16 shadow-xl"
            >
              <h2 className="font-['Lexend'] text-[#4e2f1b] text-3xl md:text-4xl font-bold mb-10 flex items-center gap-3">
                <Heart className="text-[#df6f29]" size={32} />
                Key Benefits
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {product.benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 p-5 bg-[#fbf2e7] rounded-xl"
                  >
                    <CheckCircle2 className="text-[#1f683e] flex-shrink-0 mt-0.5" size={22} />
                    <p className="text-[#664d3a] font-medium leading-relaxed">{benefit}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>
        )}

        {/* Best Consumption Moments */}
        <section className="max-w-7xl mx-auto px-6 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-[30px] p-8 md:p-16 shadow-xl"
          >
            <h2 className="font-['Lexend'] text-[#4e2f1b] text-3xl md:text-4xl font-bold mb-10 flex items-center gap-3">
              <UtensilsCrossed className="text-[#df6f29]" size={32} />
              Perfect For Every Moment
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Clock, title: "Daily Snacking", desc: "A healthy alternative to processed snacks, perfect for mid-day cravings" },
                { icon: Sparkles, title: "Fasting Periods", desc: "Light and nutritious, ideal for maintaining energy during fasting" },
                { icon: Package, title: "Travel Companion", desc: "Convenient packaging makes it perfect for on-the-go snacking" },
                { icon: Heart, title: "Wellness Journey", desc: "Supports your health goals with natural, protein-rich nutrition" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-[#fbf2e7] rounded-xl"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white flex items-center justify-center text-[#df6f29]">
                    <item.icon size={28} />
                  </div>
                  <h3 className="font-semibold text-[#4e2f1b] mb-2 text-lg">{item.title}</h3>
                  <p className="text-[#664d3a] text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Nutrition & Ingredients Grid */}
        <section className="max-w-7xl mx-auto px-6 mb-20">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Nutrition Facts */}
            {product.nutrition && product.nutrition.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-[30px] p-8 md:p-12 shadow-xl"
              >
                <h2 className="font-['Lexend'] text-[#4e2f1b] text-3xl font-bold mb-8">
                  Nutrition Highlights
                </h2>
                <div className="space-y-4">
                  {product.nutrition.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-4 border-b border-gray-100 last:border-0">
                      <span className="text-[#664d3a] font-medium text-lg">{item.label}</span>
                      <span className="text-[#4e2f1b] font-bold text-lg">{item.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Ingredients & Sourcing */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-[30px] p-8 md:p-12 shadow-xl"
            >
              <h2 className="font-['Lexend'] text-[#4e2f1b] text-3xl font-bold mb-8 flex items-center gap-3">
                <Leaf className="text-[#df6f29]" size={28} />
                Ingredients & Sourcing
              </h2>
              <div className="space-y-6">
                {product.ingredients && (
                  <div>
                    <h3 className="text-[#664d3a] font-semibold mb-3 text-lg">Ingredients</h3>
                    <p className="text-[#8c8379] leading-relaxed">{product.ingredients}</p>
                  </div>
                )}
                <div>
                  <h3 className="text-[#664d3a] font-semibold mb-3 text-lg">Sourcing</h3>
                  <p className="text-[#8c8379] leading-relaxed">
                    Our makhana is sourced directly from trusted farms that follow organic farming practices. 
                    We ensure traceability and quality at every step, from farm to your table.
                  </p>
                </div>
                {product.origin && (
                  <div>
                    <h3 className="text-[#664d3a] font-semibold mb-3 text-lg">Origin</h3>
                    <p className="text-[#8c8379]">{product.origin}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Storage & Quality Assurance */}
        <section className="max-w-7xl mx-auto px-6 mb-20">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Storage & Shelf Life */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-[30px] p-8 md:p-12 shadow-xl"
            >
              <h2 className="font-['Lexend'] text-[#4e2f1b] text-3xl font-bold mb-8 flex items-center gap-3">
                <Package className="text-[#df6f29]" size={28} />
                Storage & Shelf Life
              </h2>
              <div className="space-y-6">
                {product.storage && (
                  <div>
                    <h3 className="text-[#664d3a] font-semibold mb-3 text-lg">Storage Instructions</h3>
                    <p className="text-[#8c8379] leading-relaxed">{product.storage}</p>
                  </div>
                )}
                <div>
                  <h3 className="text-[#664d3a] font-semibold mb-3 text-lg">Shelf Life</h3>
                  <p className="text-[#8c8379] leading-relaxed">
                    Best before 12 months from date of manufacture when stored properly. 
                    Once opened, consume within 30 days for optimal freshness and crunch.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Quality & Safety Assurance */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-[30px] p-8 md:p-12 shadow-xl"
            >
              <h2 className="font-['Lexend'] text-[#4e2f1b] text-3xl font-bold mb-8 flex items-center gap-3">
                <Shield className="text-[#df6f29]" size={28} />
                Quality & Safety
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-[#664d3a] font-semibold mb-3 text-lg">Quality Standards</h3>
                  <p className="text-[#8c8379] leading-relaxed mb-4">
                    Every batch undergoes rigorous quality checks to ensure you receive only the finest makhana. 
                    We maintain strict hygiene standards throughout our production process.
                  </p>
                  <ul className="space-y-2">
                    {[
                      "100% Organic Certified",
                      "No Artificial Preservatives",
                      "Hygienically Processed",
                      "Quality Tested"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-[#8c8379]">
                        <CheckCircle2 className="text-[#1f683e] flex-shrink-0" size={18} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[#664d3a] font-semibold mb-3 text-lg">Brand</h3>
                  <p className="text-[#8c8379]">FoxBowl</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Image Showcase Section */}
        <section className="max-w-7xl mx-auto px-6 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-[30px] p-8 md:p-16 shadow-xl"
          >
            <h2 className="font-['Lexend'] text-[#4e2f1b] text-3xl md:text-4xl font-bold mb-10 text-center">
              Premium Quality, Every Time
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[galleryImages[4], galleryImages[5], galleryImages[6]].filter(Boolean).map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative rounded-[20px] overflow-hidden aspect-square group"
                >
                  <img 
                    src={img} 
                    alt={`Premium Makhana ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
