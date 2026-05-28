import React, { useEffect, useState } from "react";
import { Link, useRoute } from "wouter";
import { products } from "../data/products";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ArrowLeft, Star, ExternalLink, Leaf, Package, Shield, CheckCircle2, ShoppingBag, Users, BadgeCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function ProductDetails() {
  const [match, params] = useRoute("/product/:id");
  const productId = params?.id;
  const product = products.find((p) => p.id === productId);
  const [selectedImage, setSelectedImage] = useState(0);
  const galleryImages = product?.gallery || [product?.image].filter(Boolean) as string[];


  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fafafa] flex-col gap-4 font-['Inter']">
        <h2 className="text-3xl font-bold text-stone-800">Product not found</h2>
        <Link href="/">
          <button className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition-all hover:-translate-y-1">Back to Home</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-['Inter',sans-serif] relative overflow-hidden">
      <Navbar />

      {/* Subtle Background Blur Shapes */}
      <div className="absolute top-40 left-[-10%] w-[500px] h-[500px] bg-orange-400/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-20 right-[-10%] w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-[150px] pointer-events-none -z-10"></div>

      <main className="pt-32 pb-24 relative z-10">
        {/* Breadcrumb / Back Navigation */}
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-8">
          <Link href="/shop">
            <motion.button
              whileHover={{ x: -6 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex items-center gap-2 text-stone-500 hover:text-primary font-bold transition-colors text-sm"
            >
              <ArrowLeft size={18} />
              <span>Back to Shop</span>
            </motion.button>
          </Link>
        </div>

        {/* Main Product Layout */}
        <section className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white/80 backdrop-blur-md rounded-[32px] sm:rounded-[40px] shadow-[0_12px_40px_rgb(0,0,0,0.04)] border border-orange-50 p-6 sm:p-8 md:p-12 lg:p-16"
          >
            <div className="lg:grid flex flex-wrap lg:grid-cols-2 gap-12 lg:gap-24">

              {/* LEFT COLUMN: Images */}
              <div className="flex flex-col gap-6 w-full">
                {/* Main Large Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#fafafa] to-orange-50 aspect-[4/5] sm:aspect-square flex items-center justify-center border border-stone-100 group cursor-crosshair"
                >
                  {product.badge && (
                    <div className="absolute top-8 left-8 z-10 bg-gradient-to-r from-primary to-orange-400 text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-md">
                      {product.badge}
                    </div>
                  )}

                  <AnimatePresence mode="wait">
                    <motion.img
                      key={selectedImage}
                      initial={{ opacity: 0, filter: 'blur(10px)' }}
                      animate={{ opacity: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, filter: 'blur(10px)' }}
                      transition={{ duration: 0.3 }}
                      src={galleryImages[selectedImage]}
                      alt={`${product.name} Preview`}
                      className="w-full h-full object-contain mix-blend-multiply p-6 sm:p-8 md:p-12 transition-transform duration-500 group-hover:scale-110"
                    />
                  </AnimatePresence>
                </motion.div>

                {/* Thumbnails */}
                {galleryImages.length > 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex gap-4 overflow-x-auto pb-4 no-scrollbar"
                  >
                    {galleryImages.slice(0, 8).map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`relative rounded-xl sm:rounded-2xl overflow-hidden min-w-[70px] sm:min-w-[90px] w-16 h-16 sm:w-24 sm:h-24 border-2 transition-all duration-300 bg-[#fafafa] flex-shrink-0 ${selectedImage === index
                          ? 'border-primary shadow-[0_4px_12px_rgb(255,122,0,0.3)] scale-105'
                          : 'border-transparent hover:border-orange-200 opacity-60 hover:opacity-100 hover:scale-105'
                          }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover mix-blend-multiply p-1 sm:p-2"
                        />
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* RIGHT COLUMN: Details */}
              <div className="flex flex-col justify-center">
                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
                    }
                  }}
                >
                  {/* Tagline / Subtitle */}
                  {product.highlight && (
                    <motion.h3
                      variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}
                      className="text-primary font-bold text-sm tracking-widest uppercase mb-4"
                    >
                      {product.highlight}
                    </motion.h3>
                  )}

                  {/* Title */}
                  <motion.h1
                    variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                    className="font-['Lexend'] text-stone-800 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 sm:mb-6"
                  >
                    {product.name}
                  </motion.h1>

                  {/* Rating & Social Proof */}
                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                    className="flex items-center gap-4 mb-8"
                  >
                    <div className="flex items-center text-[#FF7A00] gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} fill="currentColor" size={20} />
                      ))}
                    </div>
                    <span className="text-stone-500 font-medium text-sm border-l border-stone-200 pl-4">120+ Verified Reviews</span>
                  </motion.div>

                  {/* Description */}
                  <motion.p
                    variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                    className="text-stone-600 leading-relaxed text-lg mb-10 font-normal"
                  >
                    {product.fullDescription || product.description}
                  </motion.p>

                  {/* Trust Badges Details Grid */}
                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 sm:mb-14"
                  >
                    {product.weight && (
                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/60 border border-stone-100 group hover:border-orange-200 transition-colors shadow-sm">
                        <div className="bg-white p-2.5 sm:p-3 rounded-xl text-primary shadow-sm group-hover:scale-110 transition-transform">
                          <Package size={22} />
                        </div>
                        <div>
                          <p className="text-xs text-stone-500 font-bold tracking-wide uppercase mb-0.5">Net Weight</p>
                          <p className="font-bold text-stone-800">{product.weight}</p>
                        </div>
                      </div>
                    )}
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/60 border border-stone-100 group hover:border-orange-200 transition-colors shadow-sm">
                      <div className="bg-white p-2.5 sm:p-3 rounded-xl text-[#059669] shadow-sm group-hover:scale-110 transition-transform">
                        <Leaf size={22} />
                      </div>
                      <div>
                        <p className="text-xs text-stone-500 font-bold tracking-wide uppercase mb-0.5">Quality</p>
                        <p className="font-bold text-stone-800">100% Organic</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Call to Actions - Strictly External Platforms Only */}
                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                    className="space-y-4"
                  >
                    <p className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4 px-1">Available Exclusively On</p>

                    <a href={product.amazonUrl || "#"} target="_blank" rel="noreferrer" className="block cursor-pointer relative overflow-hidden group rounded-2xl">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full cursor-pointer bg-gradient-to-r from-[#232F3E] to-[#131A22] text-white font-bold py-4 sm:py-[18px] px-5 sm:px-8 rounded-2xl flex items-center justify-between transition-all shadow-[0_8px_24px_rgb(35,47,62,0.25)] group-hover:shadow-[0_12px_32px_rgb(35,47,62,0.4)] relative z-10"
                      >
                        <span className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg">
                          <ShoppingBag className="text-[#FF9900]" size={22} />
                          Order via Amazon
                        </span>
                        <ExternalLink size={20} className="text-stone-400 group-hover:text-white transition-colors" />
                      </motion.button>
                      {/* Ripple Glow effect */}
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </a>

                    <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                      {/* <a href={product.flipkartUrl || "#"} target="_blank" rel="noreferrer" className="block cursor-pointer relative overflow-hidden group rounded-2xl">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full cursor-pointer bg-gradient-to-r from-[#2874F0] to-[#1e48a1] text-white font-bold py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl flex items-center justify-between transition-all shadow-[0_8px_20px_rgb(40,116,240,0.25)] group-hover:shadow-[0_12px_28px_rgb(40,116,240,0.4)] relative z-10"
                        >
                          <span className="flex items-center gap-2 text-[#FFE11B] text-sm sm:text-base">
                            Buy on Flipkart
                          </span>
                          <ExternalLink size={18} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                        </motion.button>
                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </a> */}

                      <a href={product.meeshoUrl || "#"} target="_blank" rel="noreferrer" className="block cursor-pointer relative overflow-hidden group rounded-2xl">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full cursor-pointer bg-gradient-to-r from-[#f43397] to-[#d62480] text-white font-bold py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl flex items-center justify-between transition-all shadow-[0_8px_20px_rgb(244,51,151,0.25)] group-hover:shadow-[0_12px_28px_rgb(244,51,151,0.4)] relative z-10"
                        >
                          <span className="flex items-center gap-2 text-sm sm:text-base">
                            Buy on Meesho
                          </span>
                          <ExternalLink size={18} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                        </motion.button>
                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </a>
                    </div>
                  </motion.div>

                </motion.div>
              </div>
            </div>
          </motion.div>
        </section>
        {/* Benefits & Details Section */}
        {(product.ingredients || product.benefits) && (
          <section className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-20 relative">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Product Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="bg-white/80 backdrop-blur-md rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 md:p-14 border border-stone-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)]"
              >
                <div className="flex items-center gap-5 mb-10">
                  <div className="bg-orange-50 p-4 rounded-2xl text-primary shadow-inner">
                    <Shield size={32} />
                  </div>
                  <h2 className="font-['Lexend'] text-3xl font-bold text-stone-800">Premium Standards</h2>
                </div>

                <div className="space-y-10">
                  {product.ingredients && (
                    <div>
                      <h3 className="text-stone-800 font-bold text-lg mb-3">Ingredients</h3>
                      <p className="text-stone-500 leading-relaxed font-medium">{product.ingredients}</p>
                    </div>
                  )}
                  {product.storage && (
                    <div>
                      <h3 className="text-stone-800 font-bold text-lg mb-3">Storage</h3>
                      <p className="text-stone-500 leading-relaxed font-medium">{product.storage}</p>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Benefits Highlight - Changed to Soft Warm Layout instead of Dark Gradient */}
              {product.benefits && product.benefits.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-gradient-to-br from-orange-50 to-orange-100/50 border border-orange-200/50 rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 md:p-14 shadow-sm relative overflow-hidden"
                >
                  <h2 className="font-['Lexend'] text-3xl font-bold mb-10 text-stone-800 relative z-10">Why You'll Love It</h2>
                  <div className="grid gap-5 relative z-10">
                    {product.benefits.slice(0, 6).map((benefit, index) => (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.3 }}
                        key={index}
                        className="flex items-center gap-4 bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-white/50 hover:bg-white transition-all duration-300 hover:translate-x-2 hover:shadow-sm group"
                      >
                        <CheckCircle2 className="text-primary shrink-0 transition-transform group-hover:scale-110" size={26} />
                        <span className="font-semibold tracking-wide text-stone-700">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
