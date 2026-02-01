import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  TabPanels,
} from "@headlessui/react";
import { FaAmazon, FaMinus, FaPlus, FaRegHeart, FaHeart, FaStar } from "react-icons/fa";
import { SiFlipkart } from "react-icons/si";
import { products } from "../data/productsData";
import Card from "./Card";
import { buildGalleryMedia } from "../utils/product";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

export function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [review, setReview] = useState({ details: "", rating: 1 });

  // Find product by slug
  const product = useMemo(() => {
    return products.find((p) => p.slug === slug);
  }, [slug]);

  // Get related products (excluding current product)
  const relatedProducts = useMemo(() => {
    return products.filter((p) => p.id !== product?.id).slice(0, 4);
  }, [product]);

  // Build gallery images
  const galleryImages = useMemo(() => {
    if (product) {
      const gallery = buildGalleryMedia(product);
      return gallery.length > 0 
        ? gallery.map(item => ({ src: item.src, alt: product.name, id: item.src }))
        : product.image ? [{ src: product.image, alt: product.name, id: product.image }] : [];
    }
    return [];
  }, [product]);

  // Calculate average rating
  const averageRating = useMemo(() => {
    if (product?.reviews && Array.isArray(product.reviews) && product.reviews.length > 0) {
      const totalRating = product.reviews.reduce((acc, review) => acc + (review.rating || 0), 0);
      return totalRating / product.reviews.length;
    }
    return 0;
  }, [product]);

  const reviews = product?.reviews || [];

  useEffect(() => {
    if (!product && slug) {
      // Product not found, redirect to home
      navigate("/");
    }
    window.scrollTo(0, 0);
  }, [product, slug, navigate]);

  const incrementQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decrementQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleWishlistToggle = () => {
    setIsInWishlist(!isInWishlist);
    // In a real app, you would call an API here
  };

  const handleAddToCart = () => {
    // In a real app, you would add to cart here
    alert(`Added ${quantity} ${product?.name} to cart!`);
  };

  const handleReview = () => {
    setShowModal(true);
  };

  const SubmitReview = () => {
    if (!review.details.trim()) {
      alert("Please write your review.");
      return;
    }

    if (review.details.trim().length < 10) {
      alert("Please write at least 10 characters for your review.");
      return;
    }

    // In a real app, you would submit the review here
    alert("Review submitted successfully!");
    setReview({ details: "", rating: 1 });
    setShowModal(false);
  };

  const calculateDiscountPercent = (originalPrice: string, discountPrice: string) => {
    if (!originalPrice || !discountPrice) return 0;
    const original = parseFloat(originalPrice.replace(/[₹,\s]/g, '')) || 0;
    const discount = parseFloat(discountPrice.replace(/[₹,\s]/g, '')) || 0;
    if (original > 0 && discount < original) {
      return Math.round(((original - discount) / original) * 100);
    }
    return 0;
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    const options: Intl.DateTimeFormatOptions = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Product not found</p>
      </div>
    );
  }

  // Get pricing from product data
  const price = product.originalPrice || product.price || "₹ 250";
  const discountPrice = product.price || product.discount_Price || "₹ 200";
  const discountPercent = calculateDiscountPercent(price, discountPrice);

  // Build product details
  const productDetails = [
    {
      name: "Product Details",
      items: [
        `Brand: FX BOWL`,
        `Weight: 200g`,
        `Type: Organic Makhana`,
        `Speciality: 100% Organic`,
      ],
    },
    {
      name: "Key Benefits",
      items: product.benefits || [],
    },
  ];

  return (
    <div className="min-h-screen w-full bg-white font-['Golos_Text'] text-[#4e2f1b] overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600&family=Lexend:wght@600&display=swap');
      `}</style>
      <Navbar />
      <main className="mx-auto max-w-7xl sm:px-6 sm:pt-[160px] lg:px-8 pb-16">
        <div className="mx-auto max-w-2xl lg:max-w-none">
          <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-12">
            {/* Image gallery */}
            <TabGroup className="flex flex-col-reverse lg:sticky top-20 left-0">
              <div className="mx-auto mt-6 hidden w-full max-w-2xl sm:block lg:max-w-none">
                <TabList className="grid grid-cols-4 gap-4">
                  {galleryImages.map((image) => {
                    const isVideo = /\.(mp4|webm|ogg)$/i.test(image.src);
                    return (
                      <Tab
                        key={image.id}
                        className="group relative flex cursor-pointer items-center justify-center rounded-lg bg-white text-sm font-medium uppercase text-gray-900 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all duration-200 border-2 border-transparent hover:border-gray-300"
                      >
                        <span className="sr-only">{image.alt}</span>
                        <span className="absolute inset-0 overflow-hidden rounded-lg border border-gray-200 relative">
                          {isVideo ? (
                            <>
                              <video
                                src={image.src}
                                className="h-full w-full object-cover object-center"
                                muted
                                playsInline
                                preload="metadata"
                              />
                              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                                <svg
                                  className="w-8 h-8 text-white drop-shadow-lg"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              </div>
                            </>
                          ) : (
                            <img
                              alt={image.alt}
                              src={image.src}
                              className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-105"
                              onError={(e) => {
                                e.currentTarget.src = 'https://via.placeholder.com/200x200?text=Image+Not+Found';
                              }}
                            />
                          )}
                        </span>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-lg ring-2 ring-transparent ring-offset-2 group-data-[selected]:ring-black transition-all duration-200"
                        />
                      </Tab>
                    );
                  })}
                </TabList>
              </div>

              <TabPanels>
                {galleryImages.map((image, i) => (
                  <TabPanel key={i}>
                    <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-100 shadow-lg">
                      {/\.(mp4|webm|ogg)$/i.test(image.src) ? (
                        <video
                          src={image.src}
                          autoPlay
                          muted
                          loop
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <img
                          alt={image.alt}
                          src={image.src}
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                          onError={(e) => {
                            e.currentTarget.src = 'https://via.placeholder.com/400x400?text=No+Image';
                          }}
                        />
                      )}
                    </div>
                  </TabPanel>
                ))}
              </TabPanels>
            </TabGroup>

            {/* Product info */}
            <div className="mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 leading-tight">
                {product.name}
              </h1>

              <div className="mt-4">
                <h2 className="sr-only">Product information</h2>
                <div className="flex items-baseline gap-4 flex-wrap">
                  <p className="text-2xl tracking-tight text-gray-400 line-through">
                    {price}
                  </p>
                  <p className="text-4xl font-bold tracking-tight text-gray-900">
                    {discountPrice}
                  </p>
                  {discountPercent > 0 && (
                    <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
                      Save {discountPercent}%
                    </span>
                  )}
                </div>
              </div>

              {/* Reviews */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      aria-hidden="true"
                      className={classNames(
                        averageRating >= star
                          ? "text-yellow-400"
                          : "text-gray-300",
                        "h-5 w-5 shrink-0 transition-colors"
                      )}
                    />
                  ))}
                </div>
                <p className="text-sm font-medium text-gray-600">
                  {averageRating > 0 ? averageRating.toFixed(1) : "0.0"} ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
                </p>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                <div className="relative">
                  <div
                    className={`text-base text-gray-700 leading-relaxed prose prose-sm max-w-none transition-all duration-300 ${
                      !isDescriptionExpanded 
                        ? "line-clamp-3 overflow-hidden" 
                        : ""
                    }`}
                  >
                    {product.description}
                  </div>
                  {product.description && (
                    <button
                      type="button"
                      onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                      className="mt-2 text-sm font-semibold text-green-600 hover:text-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded px-2 py-1 transition-colors duration-200 inline-block"
                    >
                      {isDescriptionExpanded ? "Read less" : "Read more"}
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-8">
                <label htmlFor="quantity" className="block text-sm font-semibold text-gray-900 mb-3">
                  Quantity
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={decrementQuantity}
                    className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={quantity <= 1}
                  >
                    <FaMinus className="h-4 w-4" />
                  </button>
                  <input
                    id="quantity"
                    type="number"
                    className="h-12 w-24 rounded-lg border-2 border-gray-300 text-center text-lg font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200"
                    value={quantity}
                    onChange={(e) => {
                      const val = Math.max(1, Number(e.target.value) || 1);
                      setQuantity(val);
                    }}
                    min="1"
                  />
                  <button
                    type="button"
                    onClick={incrementQuantity}
                    className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 transition-all duration-200"
                  >
                    <FaPlus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-10 space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex flex-1 items-center justify-center rounded-lg border border-transparent bg-black px-8 py-4 text-base font-semibold text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={handleReview}
                    className="flex flex-1 items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-8 py-4 text-base font-semibold text-gray-800 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition-all duration-200"
                  >
                    Add Review
                  </button>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleWishlistToggle}
                    className={`flex h-12 w-12 items-center justify-center rounded-lg border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition-all duration-200 ${
                      isInWishlist ? "text-red-500 border-red-300 hover:border-red-400" : ""
                    }`}
                    title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    {isInWishlist ? (
                      <FaHeart aria-hidden="true" className="h-5 w-5" />
                    ) : (
                      <FaRegHeart aria-hidden="true" className="h-5 w-5" />
                    )}
                    <span className="sr-only">{isInWishlist ? "Remove from wishlist" : "Add to wishlist"}</span>
                  </button>
                  {product.amazonUrl && (
                    <button
                      type="button"
                      onClick={() => window.open(product.amazonUrl, '_blank')}
                      className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-gray-300 bg-white text-gray-700 hover:bg-black hover:text-white hover:border-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all duration-200"
                      title="Buy on Amazon"
                    >
                      <FaAmazon className="h-6 w-6" />
                    </button>
                  )}
                  {product.flipkartUrl && (
                    <button
                      type="button"
                      onClick={() => window.open(product.flipkartUrl, '_blank')}
                      className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-gray-300 bg-white text-gray-700 hover:bg-black hover:text-white hover:border-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all duration-200"
                      title="Buy on Flipkart"
                    >
                      <SiFlipkart className="h-6 w-6" />
                    </button>
                  )}
                </div>
              </div>

              <section aria-labelledby="details-heading" className="mt-12">
                <h2 id="details-heading" className="sr-only">
                  Additional details
                </h2>
                <div className="divide-y divide-gray-200 border-t border-gray-200">
                  {productDetails.map((detail) => (
                    <Disclosure key={detail.name} as="div">
                      {({ open }) => (
                        <>
                          <h3>
                            <DisclosureButton className="group relative flex w-full items-center justify-between py-6 text-left transition-colors duration-200 hover:bg-gray-50 rounded-lg px-2 -mx-2">
                              <span className="text-base font-semibold text-gray-900">
                                {detail.name}
                              </span>
                              <span className="ml-6 flex items-center">
                                {open ? (
                                  <FaMinus
                                    className="block h-5 w-5 text-gray-600 group-hover:text-gray-900 transition-colors"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <FaPlus
                                    className="block h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors"
                                    aria-hidden="true"
                                  />
                                )}
                              </span>
                            </DisclosureButton>
                          </h3>
                          <DisclosurePanel className="pb-6 px-2">
                            <ul className="space-y-2 text-sm text-gray-700">
                              {detail.items.map((item, idx) => (
                                <li key={idx} className="flex items-start">
                                  <span className="mr-2 text-gray-400">•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </DisclosurePanel>
                        </>
                      )}
                    </Disclosure>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <section
          aria-labelledby="reviews-heading"
          className="mt-20 border-t border-gray-200 pt-16 px-4 sm:px-0"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 id="reviews-heading" className="text-3xl font-bold text-gray-900">
              Customer Reviews
            </h2>
            {reviews.length > 0 && (
              <button
                onClick={handleReview}
                className="hidden sm:flex items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-6 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition-all duration-200"
              >
                Write a Review
              </button>
            )}
          </div>
          <div className="mt-6 space-y-6">
            {reviews.length > 0 ? (
              reviews.map((reviewItem, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-shrink-0">
                      <img
                        className="h-14 w-14 rounded-full object-cover border-2 border-gray-200"
                        src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                        alt="Reviewer"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <FaStar
                              key={i}
                              className={classNames(
                                (reviewItem.rating || 0) > i
                                  ? "text-yellow-400"
                                  : "text-gray-300",
                                "h-4 w-4"
                              )}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-semibold text-gray-900">
                          Customer
                        </span>
                      </div>
                      <p className="text-base text-gray-700 leading-relaxed">
                        {reviewItem.comment || "No comment provided"}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
                <p className="text-base text-gray-600 mb-4">
                  No reviews yet. Be the first to review this product!
                </p>
                <button
                  onClick={handleReview}
                  className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-6 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition-all duration-200"
                >
                  Write the First Review
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Related Products Section */}
        <section
          aria-labelledby="related-heading"
          className="mt-20 border-t border-gray-200 py-16 px-4 sm:px-0"
        >
          <h2
            id="related-heading"
            className="text-3xl font-bold text-gray-900 mb-10"
          >
            You might also like
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 xl:gap-8">
            {relatedProducts.map((productItem) => (
              <div key={productItem.id} className="transform transition-transform duration-200 hover:-translate-y-1">
                <Card
                  image={productItem.image}
                  name={productItem.name}
                  routing={`/products/${productItem.slug}`}
                  product={productItem}
                />
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Review Modal */}
      {showModal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex justify-center items-center z-50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowModal(false);
            }
          }}
        >
          <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Share Your Experience</h2>
                <p className="text-sm mt-1">Help others by sharing your honest review</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1.5 transition-all duration-200"
                aria-label="Close modal"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Rate this product <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`transition-all duration-200 hover:scale-125 active:scale-110 ${
                      review.rating >= num 
                        ? "text-yellow-400 transform scale-110" 
                        : "text-gray-300 hover:text-yellow-200"
                    }`}
                    onClick={() =>
                      setReview((prev) => ({ ...prev, rating: num }))
                    }
                    aria-label={`Rate ${num} star${num > 1 ? 's' : ''}`}
                  >
                    <FaStar className="h-10 w-10" />
                  </button>
                ))}
                {review.rating > 0 && (
                  <span className="ml-3 text-sm font-medium text-gray-700">
                    {review.rating === 1 && "Poor"}
                    {review.rating === 2 && "Fair"}
                    {review.rating === 3 && "Good"}
                    {review.rating === 4 && "Very Good"}
                    {review.rating === 5 && "Excellent"}
                  </span>
                )}
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="review-text" className="block text-sm font-semibold text-gray-900">
                  Write your review <span className="text-red-500">*</span>
                </label>
                <span className={`text-xs ${
                  review.details.length > 500 
                    ? "text-red-500" 
                    : review.details.length > 300 
                    ? "text-yellow-500" 
                    : "text-gray-400"
                }`}>
                  {review.details.length} / 1000
                </span>
              </div>
              <textarea
                id="review-text"
                className="w-full p-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 resize-none text-gray-900 placeholder-gray-400"
                rows={6}
                placeholder="Share your experience with this product... What did you like? What could be improved?"
                value={review.details}
                maxLength={1000}
                onChange={(e) =>
                  setReview((prev) => ({ ...prev, details: e.target.value }))
                }
              />
              <p className="text-xs mt-2">
                Minimum 10 characters required
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-gray-200">
              <button
                className="px-6 py-3 bg-gray-100 text-gray-800 rounded-xl font-semibold hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition-all duration-200 order-2 sm:order-1"
                onClick={() => {
                  setReview({ details: "", rating: 1 });
                  setShowModal(false);
                }}
              >
                Cancel
              </button>
              <button
                className={`px-6 py-3 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 order-1 sm:order-2 ${
                  review.details.trim().length >= 10 && review.rating > 0
                    ? "bg-black text-white hover:bg-gray-800 focus:ring-black"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
                onClick={SubmitReview}
                disabled={review.details.trim().length < 10 || review.rating === 0}
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

