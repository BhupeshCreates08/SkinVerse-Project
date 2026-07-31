"use client";

import React from "react";
import { useCart } from "../../../context/CartContext";

export default function ProductCard8({
  id = 8,
  name = "SkinVerse Face Mask",
  description = "Revitalize & Nourish Your Skin With Our Rejuvenating Face Mask, Designed To Deeply Hydrate, Purify, & Reveal A Healthy, Radiant Glow",
  price = 23.99,
  image = "/Productsimg/facemaskimg.png",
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
        <p className="text-body text-sm mt-1">
          {description}
        </p>
        <p className="text-brand font-semibold mt-2">
          ${price.toFixed(2)}
        </p>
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