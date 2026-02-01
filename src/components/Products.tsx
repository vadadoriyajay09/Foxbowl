import React from "react";
import Card from "./Card";
import { products } from "../data/productsData";

export function Products() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-['Lexend'] text-[#4e2f1b] text-4xl md:text-6xl font-semibold mb-4">
            Our Products
          </h2>
          <p className="font-['Golos_Text'] text-[#8c8379] text-lg md:text-xl">
            Discover our premium selection of healthy snacks
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              image={product.image}
              name={product.name}
              routing={`/products/${product.slug}`}
              product={product}
              price={product.price}
              originalPrice={product.originalPrice}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

