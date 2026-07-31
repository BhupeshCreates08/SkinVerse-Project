"use client";

import React from "react";
import { useCart } from "../../../context/CartContext";

export default function ProductCard7({
  id = 7,
  name = "SkinVerse Face Wash",
  description = "Refresh & Cleanse Your Skin With Our Gentle Face Wash, Designed To Remove Impurities, Excess Oil, & Daily Buildup For A Fresh, Healthy Glow",
  originalPrice = 21.99,
  price = 12.99,
  image = "/Productsimg/facewashimg.png",
}) {
  const { addToCart } = useCart();

  const product = { id, name, price, image };

  return (
    <figure className="bg-white rounded-base shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="w-full h-56 bg-[#edede9] overflow-hidden flex items-center justify-center">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain p-4"
        />
      </div>
      <div className="p-4">
        <h3 className="font-[family-name:var(--font-playfair)] text-heading font-semibold text-lg">
          {name}
        </h3>
        <p className="text-body text-sm mt-1">{description}</p>
        <div className="mt-2 flex items-center gap-2">
          <p className="text-sm text-stone-400 line-through">
            ${originalPrice.toFixed(2)}
          </p>
          <p className="text-brand font-semibold">${price.toFixed(2)}</p>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="font-[family-name:var(--font-poppins)] mt-4 w-full px-8 py-3 bg-rose-200 text-white text-sm font-medium tracking-widest uppercase rounded-full shadow-lg hover:bg-white hover:text-heading transition-colors duration-300"
        >
          Add to Cart
        </button>
      </div>
    </figure>
  );
}
