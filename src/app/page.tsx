"use client";

import { useState } from "react";

// Types
interface Medicine {
  id: number;
  name: string;
  price: string;
  color: string;
}

interface HealthProduct {
  q: string;
  color: string;
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  // Sample Medicines Data (Ab images ki jagah colors use kiye hain)
  const medicines: Medicine[] = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    name: `Medicine Product ${i + 1}`,
    price: `Rs. ${(250 + i * 50)}`,
    color: i % 2 === 0 ? "bg-blue-100" : "bg-green-100", // Placeholder Colors
  }));

  const healthProducts: HealthProduct[] = [
    { q: "N95 Mask", color: "bg-slate-200" },
    { q: "Sanitizer", color: "bg-blue-200" },
    { q: "Thermometer", color: "bg-emerald-200" },
    { q: "BP Monitor", color: "bg-indigo-200" },
  ];

  return (
    <div className="font-sans text-gray-800 scroll-smooth selection:bg-green-100">
      
      {/* 1. Announcement Bar */}
      <div className="bg-green-600 text-white text-center py-2.5 text-xs md:text-sm font-medium">
        🚀 24/7 Support | 🛡️ 100% Genuine Medicines | 🚚 Fast Home Delivery
      </div>

      {/* 2. Navbar */}
      <nav className="shadow-sm bg-white sticky top-0 z-50 border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-green-600 text-white w-8 h-8 flex items-center justify-center rounded-lg font-bold text-xl">✚</div>
            <h1 className="text-xl md:text-2xl font-black text-green-700 tracking-tight">MediCare</h1>
          </div>

          <button className="md:hidden text-2xl text-green-700" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "✕" : "☰"}
          </button>

          <ul className="hidden md:flex gap-8 font-semibold text-sm text-gray-600 uppercase">
            <li className="hover:text-green-600 cursor-pointer transition">Home</li>
            <li className="hover:text-green-600 cursor-pointer transition">Medicines</li>
            <li className="hover:text-green-600 cursor-pointer transition">Wellness</li>
            <li className="hover:text-green-600 cursor-pointer transition">Contact</li>
          </ul>
        </div>

        {menuOpen && (
          <ul className="md:hidden px-6 pb-6 space-y-4 bg-white font-bold text-gray-700 border-t pt-4">
            <li>Home</li><li>Medicines</li><li>Wellness</li><li>Contact</li>
          </ul>
        )}
      </nav>

      {/* 3. Hero Section (No External Image) */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center px-6 py-16 md:py-24">
        <div className="text-center md:text-left space-y-6">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
            Your Health Is Our <span className="text-green-600">Priority.</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Aapki sehat hamari zimmedari. Order genuine medicines from Chiniot's most trusted pharmacy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-green-600 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-green-700 transition">
              Shop Now
            </button>
            <button className="border-2 border-green-600 text-green-600 px-10 py-4 rounded-full font-bold hover:bg-green-50 transition">
              Contact Us
            </button>
          </div>
        </div>
        
        {/* Visual Placeholder instead of Image */}
        <div className="hidden md:flex h-[400px] w-full bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl border-2 border-dashed border-green-200 items-center justify-center">
           <div className="text-center">
              <div className="text-6xl mb-4">🏥</div>
              <p className="text-green-700 font-bold uppercase tracking-widest text-sm">Pharmacy Image Placeholder</p>
           </div>
        </div>
      </section>

      {/* 4. Categories */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-black text-center mb-12">Shop By Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {["Tablets", "Syrups", "Injections", "Baby Care", "Personal", "Devices"].map((cat) => (
              <div key={cat} className="p-8 bg-white rounded-2xl shadow-sm text-center border-2 border-transparent hover:border-green-500 transition cursor-pointer">
                <div className="text-4xl mb-4">📦</div>
                <h4 className="text-sm font-bold text-gray-700">{cat}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Product Grid (CSS Based Placeholders) */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h3 className="text-3xl font-black text-gray-900 mb-12">Featured Products</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {medicines.map((med) => (
            <div key={med.id} className="bg-white rounded-3xl border border-gray-100 p-5 hover:shadow-xl transition group">
              {/* Product Placeholder Box */}
              <div className={`h-48 w-full rounded-2xl ${med.color} flex items-center justify-center text-4xl group-hover:scale-105 transition duration-500`}>
                💊
              </div>
              <div className="mt-5">
                <h4 className="font-bold text-lg text-gray-800">{med.name}</h4>
                <p className="text-green-600 font-black text-xl mt-1">{med.price}</p>
                <button className="mt-4 w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-green-600 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Health Care Section */}
      <section className="bg-slate-900 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-black text-center mb-12 text-white uppercase tracking-widest">Wellness Essentials</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {healthProducts.map((item, i) => (
              <div key={i} className="relative h-60 w-full overflow-hidden rounded-3xl bg-white/10 border border-white/20 flex flex-col items-center justify-center p-6 text-center">
                 <div className={`w-20 h-20 rounded-full ${item.color} mb-4 flex items-center justify-center text-3xl shadow-inner`}>
                    ✨
                 </div>
                 <h4 className="text-white font-black text-lg uppercase">{item.q}</h4>
                 <p className="text-green-400 text-xs font-bold mt-2 tracking-widest">BEST QUALITY</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="bg-white border-t py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h1 className="text-2xl font-black text-green-700 tracking-tight">MediCare.</h1>
            <p className="text-gray-400 text-sm mt-2">Certified medicines delivered safely.</p>
          </div>
          <div className="flex gap-8 font-bold text-sm text-gray-500">
            <span>Privacy</span><span>Terms</span><span>Contact</span>
          </div>
          <p className="text-gray-400 text-xs">© {new Date().getFullYear()} Chiniot Pharmacy. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}