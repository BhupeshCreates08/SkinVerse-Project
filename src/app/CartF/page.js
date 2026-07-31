"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cartItems: items, increaseQty, decreaseQty, removeItem } = useCart();

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const couponCode = "NewBuyer";
  const discount = subtotal * 0.2;
  const totalAfterDiscount = subtotal - discount;

  return (
    <section className="min-h-screen bg-gradient-to-b from-yellow-50 via-orange-50 to-purple-50 pt-28 pb-16">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="mb-10">
          <span className="font-[family-name:var(--font-poppins)] text-xs uppercase tracking-[0.3em] text-amber-700">
            Shopping Bag
          </span>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-4xl font-semibold text-stone-900">
            Your Cart
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl border border-yellow-100 bg-white/80 p-12 text-center shadow-sm backdrop-blur-sm">
            <p className="text-stone-700">Your cart is empty.</p>
            <Link
              href="/Product"
              className="mt-5 inline-block rounded-full bg-amber-100 px-8 py-3 font-[family-name:var(--font-poppins)] text-sm font-medium uppercase tracking-widest text-amber-900 transition-colors duration-300 hover:bg-amber-200"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-3xl border border-yellow-100 bg-white p-4 shadow-sm"
                >
                  <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-yellow-50">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain p-2"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-medium text-stone-900">{item.name}</h3>
                    <p className="mt-1 font-semibold text-amber-700">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center overflow-hidden rounded-full border border-orange-200 bg-orange-50">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-3 py-1 text-stone-800 hover:bg-orange-100"
                    >
                      −
                    </button>
                    <span className="px-3 text-sm text-stone-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-3 py-1 text-stone-800 hover:bg-orange-100"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-2 text-sm text-stone-500 hover:text-purple-700"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="h-fit rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-[family-name:var(--font-playfair)] text-xl font-semibold text-stone-900">
                Order Summary
              </h2>

              <div className="mb-2 flex justify-between text-sm text-stone-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="mb-2 flex justify-between text-sm text-stone-600">
                <span>New Customer (20%)</span>
                <span>-${discount.toFixed(2)}</span>
              </div>

              <div className="mb-4 flex justify-between text-sm text-stone-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="flex justify-between border-t border-purple-100 pt-4 text-lg font-semibold text-stone-900">
                <span>Total</span>
                <span>${totalAfterDiscount.toFixed(2)}</span>
              </div>

              <button className="mt-6 w-full rounded-full bg-amber-100 py-3 font-[family-name:var(--font-poppins)] text-sm font-medium uppercase tracking-widest text-amber-900 transition-colors duration-300 hover:bg-amber-200">
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
