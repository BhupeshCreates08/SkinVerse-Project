import React from "react";
import ProductCard from "../common/Productcards/ProductCard";
import ProductCard3 from "../common/Productcards/ProductCard3";
import ProductCard5 from "../common/Productcards/ProductCard5";
import ProductCard7 from "../common/Productcards/ProductCard7";

export default function LatestProducts() {
  return (
    <section className="bg-neutral-primary">
      <div className="text-center">
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-heading pt-8 pb-8">
          Latest Deals
        </h2>
      </div>
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 px-4">
        <ProductCard/>
        <ProductCard3/>
        <ProductCard5/>
        <ProductCard7/>
      </div>
    </section>
  );
}
