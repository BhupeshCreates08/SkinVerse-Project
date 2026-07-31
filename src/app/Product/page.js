import React from 'react'
import ProductCard from '../components/common/Productcards/ProductCard'
import ProductCard2 from '../components/common/Productcards/ProductCard2'
import ProductCard3 from '../components/common/Productcards/ProductCard3'
import ProductCard4 from '../components/common/Productcards/ProductCard4'
import ProductCard5 from '../components/common/Productcards/ProductCard5'
import ProductCard6 from '../components/common/Productcards/ProductCard6'
import ProductCard7 from '../components/common/Productcards/ProductCard7'
import ProductCard8 from '../components/common/Productcards/ProductCard8'


export default function ProductPage() {
  return (
    <div className="pt-24">
       <h1 className="font-[family-name:var(--font-playfair)] text-center text-4xl md:text-5xl font-semibold text-heading py-12">
        Discover SkinVerse Collection
      </h1>

      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 pb-16">
        <ProductCard/>
        <ProductCard2/>
        <ProductCard3/>
        <ProductCard4/>
        <ProductCard5/>
        <ProductCard6/>
        <ProductCard7/>
        <ProductCard8/>
      </div>
    </div>
  )
}