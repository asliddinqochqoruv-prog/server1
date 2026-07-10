"use client";
import { useState } from "react";
import { ShoppingCart, Search, ShoppingBag, Star, Trash2, ArrowLeft, Car, LayoutGrid, Heart, SlidersHorizontal } from "lucide-react";

// 1. MAHSULOTNING TURI (TypeScript interfeysi)
interface Product {
  id: number;
  title: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  category: string;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

// 2. MAHSULOTLAR BAZASI
const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Smartfon Xiaomi Redmi Note 13 8/256 GB",
    price: 2500000,
    oldPrice: 3000000,
    rating: 4.8,
    reviews: 124,
    category: "elektronika",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&q=80",
  },
  {
    id: 2,
    title: "Simsiz quloqchinlar Apple AirPods 3",
    price: 2100000,
    oldPrice: 2400000,
    rating: 4.9,
    reviews: 85,
    category: "elektronika",
    image: "https://images.unsplash.com/photo-1588444837495-c6cfeb526a20?w=500&q=80",
  },
  {
    id: 3,
    title: "Chevrolet Malibu 2 (Poziciya 4 Turbo) Qora",
    price: 280000000,
    oldPrice: 300000000,
    rating: 5.0,
    reviews: 12,
    category: "mashinalar",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&q=80",
  },
  {
    id: 4,
    title: "BYD Song Plus Champion Edition EV",
    price: 340000000,
    oldPrice: 360000000,
    rating: 4.9,
    reviews: 42,
    category: "mashinalar",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=500&q=80",
  },
  {
    id: 5,
    title: "Erkaklar krossovkasi Nike Air Max Sport",
    price: 850000,
    oldPrice: 1200000,
    rating: 4.6,
    reviews: 210,
    category: "kiyim",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
  },
  {
    id: 6,
    title: "Chevrolet Cobalt (Poziciya 4 AT) To'q kulrang",
    price: 150000000,
    oldPrice: 160000000,
    rating: 4.7,
    reviews: 67,
    category: "mashinalar",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&q=80",
  }
];

export default function Home() {
  // --- STATE-LAR ---
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [currentTab, setCurrentTab] = useState<string>("home"); 
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>(" ");
  const [sortBy, setSortBy] = useState<string>("default");

  // --- FUNKSIYALAR ---
  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const exists = prevCart.find((item) => item.id === product.id);
      if (exists) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  const removeFromCart = (id: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, amount: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + amount;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      })
    );
  };

  // --- HISOBLASH QISMI ---
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // --- FILTRLASH VA SARALASH ---
  let filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase().trim());
    return matchesCategory && matchesSearch;
  });

  if (sortBy === "cheap") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "expensive") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900 font-sans antialiased">
      
      {/* TEPADAGI MENYU (NAVBAR) */}
      <header className="sticky top-0 bg-white z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          
          <button onClick={() => { setCurrentTab("home"); setSelectedCategory("all"); setSearchQuery(""); }} className="flex items-center gap-2 text-purple-700 font-bold text-2xl tracking-tight">
            <ShoppingBag className="w-8 h-8 fill-purple-100" />
            <span>uzum market</span>
          </button>

          <div className="flex-1 max-w-xl relative hidden sm:block">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Mahsulotlar bo'yicha qidirish..."
              className="w-full bg-gray-100 py-2.5 px-4 pr-10 rounded-lg text-sm outline-none border border-transparent focus:border-purple-500 focus:bg-white transition"
            />
            <Search className="absolute right-3 top-3 text-gray-400 w-4 h-4" />
          </div>

          <div className="flex items-center gap-5">
            <button onClick={() => setCurrentTab("cart")} className="relative flex flex-col items-center gap-0.5 text-gray-700 hover:text-purple-700 transition">
              <ShoppingCart className="w-6 h-6" />
              <span className="text-xs font-medium hidden md:block">Savatcha</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-purple-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ASOSIY MATN MATNI */}
      <main className="max-w-7xl mx-auto p-4 md:p-6">
        
        {/* BOSH SAHIFA */}
        {currentTab === "home" && (
          <div>
            <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-6 overflow-x-auto gap-4">
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition ${
                    selectedCategory === "all" ? "bg-purple-100 text-purple-700 font-semibold" : "bg-white border text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" /> Hammasi
                </button>
                <button
                  onClick={() => setSelectedCategory("mashinalar")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition ${
                    selectedCategory === "mashinalar" ? "bg-purple-100 text-purple-700 font-semibold" : "bg-white border text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Car className="w-4 h-4" /> Mashinalar bo'limi
                </button>
              </div>

              <div className="flex items-center gap-2 bg-white border rounded-lg px-3 py-1.5 text-sm text-gray-600">
                <SlidersHorizontal className="w-4 h-4" />
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent outline-none cursor-pointer font-medium"
                >
                  <option value="default">Saralash</option>
                  <option value="cheap">Dastlab arzonlar</option>
                  <option value="expensive">Dastlab qimmatlar</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <p className="text-center text-gray-500 py-10">Hech qanday mahsulot topilmadi.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-xl overflow-hidden border border-gray-200/60 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between relative group">
                    
                    <button 
                      onClick={() => toggleFavorite(product.id)}
                      className="absolute top-2 right-2 z-10 bg-white/80 backdrop-blur-sm p-1.5 rounded-full shadow-sm text-gray-400 hover:text-red-500 transition"
                    >
                      <Heart className={`w-4 h-4 ${favorites.includes(product.id) ? "fill-red-500 text-red-500" : ""}`} />
                    </button>

                    <div>
                      <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden">
                        <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                      </div>
                      
                      <div className="p-3">
                        <h3 className="text-xs sm:text-sm text-gray-800 line-clamp-2 h-10 mb-1 leading-tight">{product.title}</h3>
                        
                        <div className="flex items-center gap-1 text-[11px] text-gray-500 mb-2">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span className="font-semibold text-gray-700">{product.rating}</span>
                          <span>({product.reviews} baho)</span>
                        </div>

                        <div className="inline-block bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded mb-2">
                          {Math.round(product.price / 12).toLocaleString()} som/oyiga
                        </div>

                        <div>
                          <span className="text-[11px] line-through text-gray-400 block">{product.oldPrice.toLocaleString()} so'm</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 pt-0 flex items-center justify-between mt-auto">
                      <span className="text-sm sm:text-base font-bold text-gray-900">{product.price.toLocaleString()} so'm</span>
                      <button
                        onClick={() => addToCart(product)}
                        className="p-2 bg-gray-100 hover:bg-purple-600 text-gray-800 hover:text-white rounded-lg transition-colors"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SAVATCHA SAHIFASI */}
        {currentTab === "cart" && (
          <div>
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border p-6">
                <h2 className="text-xl font-bold mb-2">Savatchangiz hozircha bo‘sh</h2>
                <p className="text-gray-500 mb-6">Xarid qilishni bosh sahifadan boshlang</p>
                <button onClick={() => setCurrentTab("home")} className="bg-purple-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-purple-700 transition flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" /> Do'kon sahifasiga qaytish
                </button>
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-bold mb-6">Sizning savatchangiz ({cartCount} mahsulot)</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                  
                  <div className="lg:col-span-2 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0 items-center">
                        <img src={item.image} alt={item.title} className="w-20 h-24 object-cover rounded-xl bg-gray-50" />
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between gap-2">
                              <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-tight">{item.title}</h3>
                              <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center border rounded-lg bg-gray-50">
                              <button onClick={() => updateQuantity(item.id, -1)} className="px-2.5 py-1 text-gray-600 hover:bg-gray-200 transition font-bold text-sm">-</button>
                              <span className="px-3 text-sm font-semibold text-gray-800">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="px-2.5 py-1 text-gray-600 hover:bg-gray-200 transition font-bold text-sm">+</button>
                            </div>
                            <span className="text-base font-bold text-gray-900">{(item.price * item.quantity).toLocaleString()} so'm</span>
                          </div>

                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm sticky top-24">
                    <h3 className="text-lg font-bold mb-4 text-gray-800">Buyurtma shartlari</h3>
                    <div className="flex justify-between text-sm mb-2 text-gray-600">
                      <span>Mahsulotlar soni:</span>
                      <span>{cartCount} dona</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2 text-gray-600">
                      <span>Yetkazib berish:</span>
                      <span className="text-green-600 font-medium">Tekin (1 kun)</span>
                    </div>
                    <div className="border-t border-gray-100 my-4"></div>
                    <div className="flex justify-between items-end mb-6">
                      <span className="text-sm font-medium">Jami summa:</span>
                      <span className="text-xl font-bold text-purple-700">{cartTotal.toLocaleString()} so'm</span>
                    </div>
                    <button onClick={() => alert("Buyurtma muvaffaqiyatli rasmiylashtirildi!")} className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-xl transition shadow-md">
                      Xaridni rasmiylashtirish
                    </button>
                  </div>

                </div>
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  );
}