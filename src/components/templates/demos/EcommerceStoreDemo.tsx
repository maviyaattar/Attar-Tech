"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Check,
  Star,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  colors: string[];
}

export const EcommerceStoreDemo: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cart, setCart] = useState<{ product: Product; qty: number; color: string }[]>([
    {
      product: {
        id: "p1",
        name: "Minimalist Cyber Backpack",
        price: 2499,
        category: "bags",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop",
        rating: 4.9,
        colors: ["#000", "#1E293B", "#3B82F6"],
      },
      qty: 1,
      color: "#000",
    },
  ]);
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "success">("cart");

  const products: Product[] = [
    {
      id: "p1",
      name: "Minimalist Cyber Backpack",
      price: 2499,
      category: "bags",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop",
      rating: 4.9,
      colors: ["#000", "#1E293B", "#3B82F6"],
    },
    {
      id: "p2",
      name: "Acoustic Noise-Cancelling Headphones",
      price: 4999,
      category: "audio",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop",
      rating: 4.8,
      colors: ["#111827", "#E2E8F0"],
    },
    {
      id: "p3",
      name: "Titanium Mechanical Chrono Watch",
      price: 7999,
      category: "accessories",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop",
      rating: 5.0,
      colors: ["#334155", "#0F172A"],
    },
    {
      id: "p4",
      name: "Ergonomic Desk Deskpad Mat",
      price: 1299,
      category: "accessories",
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=600&auto=format&fit=crop",
      rating: 4.7,
      colors: ["#000", "#64748B"],
    },
  ];

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1, color: product.colors[0] }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === id) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as any
    );
  };

  const totalItems = cart.reduce((acc, curr) => acc + curr.qty, 0);
  const subtotal = cart.reduce((acc, curr) => acc + curr.product.price * curr.qty, 0);

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#090D17] text-slate-100 min-h-screen font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-[#06080F]/90 backdrop-blur-md px-6 py-4 sticky top-0 z-30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-extrabold text-lg text-white tracking-widest uppercase">
            AURA GOODS
          </span>
          <span className="text-[10px] font-mono bg-blue-950 text-blue-400 border border-blue-800 px-2 py-0.5 rounded">
            E-Commerce Demo
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-950 border-b border-slate-800 py-12 px-6 text-center">
        <span className="text-xs font-mono font-bold text-blue-400 uppercase tracking-widest">
          Spring 2026 Collection
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white mt-2 tracking-tight">
          Engineered for Daily Utility
        </h1>
        <p className="text-slate-400 text-sm max-w-xl mx-auto mt-2">
          Precision crafted minimal goods with instant checkout and free pan-India shipping.
        </p>
      </div>

      {/* Catalog & Filter */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Category Filters */}
        <div className="flex items-center justify-between pb-8 border-b border-slate-800 mb-8 flex-wrap gap-4">
          <div className="flex gap-2">
            {["all", "bags", "audio", "accessories"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-semibold px-4 py-2 rounded-lg uppercase tracking-wider transition-colors ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white"
                    : "bg-slate-900 text-slate-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono text-slate-400">
            Showing {filteredProducts.length} items
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-[#0D1222] border border-slate-800 rounded-2xl overflow-hidden group hover:border-blue-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full bg-slate-950 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                  <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-md px-2 py-1 rounded text-[11px] font-mono text-amber-400 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{p.rating}</span>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                    {p.category}
                  </span>
                  <h3 className="text-sm font-bold text-white line-clamp-1">{p.name}</h3>
                  <div className="text-base font-extrabold text-blue-400 font-mono">
                    ₹{p.price.toLocaleString("en-IN")}
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0">
                <button
                  onClick={() => addToCart(p)}
                  className="w-full py-2.5 bg-slate-800 hover:bg-blue-600 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Slide-in Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-md bg-[#0C1120] border-l border-slate-800 h-full flex flex-col justify-between p-6 shadow-2xl animate-in slide-in-from-right duration-300">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-blue-400" />
                  <span className="font-bold text-white text-base">Your Cart ({totalItems})</span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 rounded-lg bg-slate-900 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="py-4 space-y-3 overflow-y-auto max-h-[50vh]">
                {cart.length === 0 ? (
                  <p className="text-sm text-slate-400 text-center py-8">Your cart is empty.</p>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#070A12] border border-slate-800"
                    >
                      <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-slate-900">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">
                          {item.product.name}
                        </h4>
                        <span className="text-xs text-blue-400 font-mono font-semibold">
                          ₹{(item.product.price * item.qty).toLocaleString("en-IN")}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg p-1">
                        <button
                          onClick={() => updateQty(item.product.id, -1)}
                          className="p-1 text-slate-400 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-bold px-1.5">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.product.id, 1)}
                          className="p-1 text-slate-400 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Checkout Area */}
            <div className="border-t border-slate-800 pt-4 space-y-4">
              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono font-semibold">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-emerald-400">
                  <span>Shipping</span>
                  <span className="font-mono">FREE (Pan-India)</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800">
                  <span>Total</span>
                  <span className="font-mono text-blue-400">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {checkoutStep === "cart" ? (
                <button
                  onClick={() => setCheckoutStep("success")}
                  disabled={cart.length === 0}
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout (Demo)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/60 text-center space-y-2 animate-in fade-in-50">
                  <span className="text-xs font-bold text-emerald-400 flex items-center justify-center gap-1.5">
                    <Check className="w-4 h-4" /> Order Simulation Complete!
                  </span>
                  <p className="text-[11px] text-slate-300">
                    In production, this integrates directly with Razorpay / Stripe and auto-generates invoice via n8n.
                  </p>
                  <button
                    onClick={() => {
                      setCheckoutStep("cart");
                      setIsCartOpen(false);
                    }}
                    className="text-xs text-emerald-300 underline font-semibold mt-1"
                  >
                    Reset Demo
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
