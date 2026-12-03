"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Utensils, Calendar, Clock, Users, Check, Sparkles } from "lucide-react";

export const RestaurantDemo: React.FC = () => {
  const [activeCourse, setActiveCourse] = useState("all");
  const [guestCount, setGuestCount] = useState(2);
  const [bookingDone, setBookingDone] = useState(false);

  const menuItems = [
    { name: "Truffle Infused Risotto", course: "mains", price: "₹650", desc: "Aged carnaroli rice, wild forest mushrooms, 24-month parmigiano.", veg: true },
    { name: "Smoked Burrata & Heirloom Figs", course: "starters", price: "₹480", desc: "Handcrafted burrata, balsamic reduction, toasted sourdough.", veg: true },
    { name: "Pan-Seared Sea Bass", course: "mains", price: "₹890", desc: "Lemon herb emulsion, saffron polenta, charred asparagus.", veg: false },
    { name: "Dark Chocolate Fondant", course: "desserts", price: "₹420", desc: "70% Single-origin chocolate with Madagascar vanilla gelato.", veg: true },
  ];

  const filteredMenu = activeCourse === "all" ? menuItems : menuItems.filter((m) => m.course === activeCourse);

  return (
    <div className="bg-[#0A0908] text-[#F3EFEA] min-h-screen font-sans">
      <header className="border-b border-[#2D261E] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Utensils className="w-5 h-5 text-amber-500" />
          <span className="font-serif tracking-widest text-lg font-bold text-amber-100">L&apos;ARÔME</span>
          <span className="text-[10px] font-mono text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded ml-2">
            Restaurant Demo
          </span>
        </div>
        <a href="#book" className="text-xs uppercase tracking-widest px-4 py-2 bg-amber-600 hover:bg-amber-500 text-black font-bold rounded">
          Reserve a Table
        </a>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-500">Fine Dining & Culinary Art</span>
          <h1 className="text-4xl sm:text-6xl font-serif text-amber-100">The Tasting Experience</h1>
        </div>

        {/* Menu Tabs */}
        <div className="space-y-6">
          <div className="flex justify-center gap-3 border-b border-[#2D261E] pb-4">
            {["all", "starters", "mains", "desserts"].map((c) => (
              <button
                key={c}
                onClick={() => setActiveCourse(c)}
                className={`text-xs uppercase font-mono tracking-wider px-3 py-1.5 rounded transition-colors ${
                  activeCourse === c ? "bg-amber-600 text-black font-bold" : "text-stone-400 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredMenu.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#141210] border border-[#2D261E] flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-serif font-bold text-amber-100 text-base flex items-center gap-2">
                      <span>{item.name}</span>
                      {item.veg && <span className="text-[9px] font-mono text-emerald-400 border border-emerald-800 px-1 rounded">VEG</span>}
                    </h4>
                    <p className="text-xs text-stone-400 mt-1">{item.desc}</p>
                  </div>
                  <span className="font-mono font-bold text-amber-400 text-sm ml-4">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Table Booking Form Simulation */}
        <div id="book" className="bg-[#141210] border border-[#2D261E] rounded-2xl p-6 sm:p-8 max-w-xl mx-auto space-y-4">
          <h3 className="font-serif text-xl text-center text-amber-100">Table Reservation</h3>
          {!bookingDone ? (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-stone-400 block mb-1">Guests</label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full bg-[#0A0908] border border-[#2D261E] text-white p-2 rounded"
                  >
                    {[1, 2, 4, 6, 8].map((n) => (
                      <option key={n} value={n}>{n} Guests</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-stone-400 block mb-1">Time</label>
                  <select className="w-full bg-[#0A0908] border border-[#2D261E] text-white p-2 rounded">
                    <option>7:30 PM (Dinner)</option>
                    <option>8:30 PM (Dinner)</option>
                    <option>1:00 PM (Lunch)</option>
                  </select>
                </div>
              </div>
              <button
                onClick={() => setBookingDone(true)}
                className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-black font-bold uppercase tracking-wider rounded transition-all mt-2"
              >
                Confirm Table (Demo)
              </button>
            </div>
          ) : (
            <div className="p-4 rounded bg-emerald-950/60 border border-emerald-800 text-center space-y-1">
              <span className="text-xs text-emerald-400 font-bold flex items-center justify-center gap-1">
                <Check className="w-4 h-4" /> Table Confirmed for {guestCount} Guests!
              </span>
              <p className="text-[11px] text-stone-300">Automated WhatsApp SMS & calendar invite generated.</p>
              <button onClick={() => setBookingDone(false)} className="text-[11px] text-emerald-300 underline font-semibold mt-1">
                Book Another Table
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
