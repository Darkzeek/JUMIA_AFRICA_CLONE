import React, { useState, useEffect, useCallback } from 'react';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Heart, 
  Menu, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Lock,
  Smartphone,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  Flame,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- TYPES ---
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  imageColor: string;
}

interface CartItem extends Product {
  quantity: number;
}

// --- DUMMY DATA ---
const PRODUCTS: Product[] = [
  { id: 1, name: "Apple iPhone 14 Pro Max - 256GB - Gold", category: "Phones", price: 950000, originalPrice: 1200000, discount: 21, rating: 4.8, reviewCount: 124, badge: "Hot Deal", imageColor: "bg-amber-100" },
  { id: 2, name: "Samsung 55\" Crystal UHD 4K Smart TV", category: "Electronics", price: 420000, originalPrice: 550000, discount: 24, rating: 4.5, reviewCount: 89, badge: "Free Delivery", imageColor: "bg-blue-100" },
  { id: 3, name: "Nike Air Max 270 - Men's Running Shoes", category: "Fashion", price: 45000, originalPrice: 65000, discount: 31, rating: 4.7, reviewCount: 256, badge: "Best Seller", imageColor: "bg-slate-100" },
  { id: 4, name: "Binatone 1.5L Blender & Grinder BLG-450", category: "Home", price: 28500, originalPrice: 35000, discount: 18, rating: 4.2, reviewCount: 67, badge: "New", imageColor: "bg-green-50" },
  { id: 5, name: "HP Pavilion 15 Core i5 8GB RAM 512GB SSD", category: "Computing", price: 580000, originalPrice: 650000, discount: 11, rating: 4.6, reviewCount: 45, imageColor: "bg-gray-100" },
  { id: 6, name: "Axe Antiperspirant Deodorant 48H Fresh", category: "Health & Beauty", price: 2500, originalPrice: 3800, discount: 34, rating: 4.4, reviewCount: 1200, badge: "Selling Fast", imageColor: "bg-purple-100" },
  { id: 7, name: "Generic Men's Oxford Breathable Sneakers", category: "Fashion", price: 12000, originalPrice: 18000, discount: 33, rating: 3.9, reviewCount: 312, imageColor: "bg-orange-50" },
  { id: 8, name: "Sony PS5 Console with Wireless Controller", category: "Electronics", price: 620000, originalPrice: 750000, discount: 17, rating: 4.9, reviewCount: 843, badge: "Hot Deal", imageColor: "bg-zinc-100" },
  { id: 9, name: "Nexus 2-Burner Gas Cooker GC-202B", category: "Home", price: 15400, originalPrice: 22000, discount: 30, rating: 4.3, reviewCount: 156, imageColor: "bg-rose-50" },
  { id: 10, name: "Milo Chocolate Malt Drink 800g", category: "Grocery", price: 4200, originalPrice: 4800, discount: 12, rating: 4.8, reviewCount: 3400, badge: "Best Seller", imageColor: "bg-emerald-50" },
  { id: 11, name: "Oraimo FreePods 3 Truly Wireless Earbuds", category: "Computing", price: 18500, originalPrice: 24000, discount: 23, rating: 4.5, reviewCount: 230, imageColor: "bg-indigo-50" },
  { id: 12, name: "Adidas Adicolor Backpack - Unisex", category: "Fashion", price: 15000, originalPrice: 25000, discount: 40, rating: 4.6, reviewCount: 78, badge: "40% OFF", imageColor: "bg-yellow-50" }
];

const CATEGORIES = [
  { name: 'Electronics', color: 'bg-blue-500' },
  { name: 'Fashion', color: 'bg-pink-500' },
  { name: 'Home', color: 'bg-green-500' },
  { name: 'Beauty', color: 'bg-purple-500' },
  { name: 'Grocery', color: 'bg-orange-500' },
  { name: 'Computing', color: 'bg-slate-500' },
  { name: 'Phones', color: 'bg-red-500' },
  { name: 'Sporting', color: 'bg-emerald-500' },
  { name: 'Baby', color: 'bg-sky-500' },
  { name: 'Auto', color: 'bg-indigo-500' }
];

// --- HELPER FUNCTIONS ---
const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(val);
};

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [notifications, setNotifications] = useState<{ id: number; message: string }[]>([]);
  const [emailSubbed, setEmailSubbed] = useState(false);

  // Countdown Timer logic
  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      const diff = endOfDay.getTime() - now.getTime();
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      
      setTimeLeft({ hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Hero Slider logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Interactions
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message: "Item added to cart!" }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  const toggleWishlist = (id: number) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartAmount = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-jumia-orange text-white py-1.5 px-4 overflow-hidden relative z-[60]">
        <div className="whitespace-nowrap animate-marquee flex gap-12 font-medium text-xs md:text-sm">
          <span>FREE DELIVERY on orders above ₦10,000</span>
          <span>Download the Jumia App</span>
          <span>Sell on Jumia</span>
          <span className="opacity-70">|</span>
          <span>FREE DELIVERY on orders above ₦10,000</span>
          <span>Download the Jumia App</span>
          <span>Sell on Jumia</span>
        </div>
      </div>

      {/* 2. STICKY HEADER / NAVBAR */}
      <header className="sticky top-0 bg-white z-50 shadow-md transition-shadow">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 md:h-20 flex items-center gap-4">
          {/* Mobile Menu Icon */}
          <button 
            className="lg:hidden p-2 hover:bg-gray-100 rounded-full"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-jumia-orange">JUMIA</span>
            <span className="hidden sm:inline w-6 h-6 ml-1 bg-jumia-orange text-white rounded-full p-0.5 inline-flex items-center justify-center font-bold text-[10px]">★</span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-grow max-w-2xl relative">
            <div className="flex w-full group">
              <input 
                type="text" 
                placeholder="Search products, brands and categories"
                className="w-full border-2 border-gray-300 rounded-l-md px-10 py-2 focus:border-jumia-orange outline-none transition-colors"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <button className="bg-jumia-orange text-white px-6 font-bold rounded-r-md hover:bg-opacity-90 transition-all uppercase text-sm">
                Search
              </button>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="flex items-center gap-4 md:gap-6 ml-auto">
            <div className="hidden lg:flex items-center gap-1 group cursor-pointer hover:text-jumia-orange transition-colors">
              <User className="w-5 h-5 md:w-6 md:h-6" />
              <span className="font-medium text-sm">Hi, User</span>
            </div>
            <div className="flex items-center gap-1 relative cursor-pointer hover:text-jumia-orange transition-colors" onClick={() => setIsCartOpen(true)}>
              <div className="relative">
                <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
                {totalCartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-jumia-orange text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                    {totalCartItems}
                  </span>
                )}
              </div>
              <span className="hidden md:block font-medium text-sm">Cart</span>
            </div>
            <a href="#" className="hidden lg:block text-sm font-bold border-b-2 border-transparent hover:border-jumia-orange transition-all">Sell on Jumia</a>
          </div>
        </div>

        {/* 3. MEGA NAVIGATION BAR (Desktop) */}
        <nav className="hidden lg:block bg-white border-t border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-8 flex gap-8">
            {CATEGORIES.map((cat, i) => (
              <div key={i} className="group relative py-3">
                <button className="flex items-center gap-1 text-sm font-medium hover:text-jumia-orange transition-colors uppercase tracking-wide">
                  {cat.name}
                </button>
                <div className="absolute top-full left-0 w-64 bg-white shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border-t-2 border-jumia-orange p-6 flex flex-col gap-3 rounded-b-lg">
                  <h4 className="font-bold text-gray-900 mb-2">Popular In {cat.name}</h4>
                  <a href="#" className="text-sm hover:text-jumia-orange transition-colors">Latest Releases</a>
                  <a href="#" className="text-sm hover:text-jumia-orange transition-colors">Bestsellers</a>
                  <a href="#" className="text-sm hover:text-jumia-orange transition-colors">Deals & Offers</a>
                  <hr className="my-1 border-gray-100" />
                  <a href="#" className="text-sm font-bold flex items-center justify-between group/link hover:text-jumia-orange">
                    See All <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </nav>
      </header>

      {/* MOBILE SEARCH (Visible only on mobile) */}
      <div className="md:hidden p-4 bg-white border-b border-gray-100">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search products..."
            className="w-full bg-gray-100 rounded-md py-3 pl-10 pr-4 outline-none text-sm"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
        </div>
      </div>

      <main className="flex-grow">
        
        {/* 4. HERO SECTION — SPLIT BANNER */}
        <section className="max-w-7xl mx-auto px-0 md:px-4 lg:px-8 py-0 md:py-6 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-4">
          {/* Main Slider */}
          <div className="col-span-1 md:col-span-4 lg:col-span-8 relative aspect-[16/9] md:aspect-auto md:h-96 rounded-none md:rounded-lg overflow-hidden group">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 bg-gradient-to-br from-jumia-orange to-orange-600 flex items-center px-8 md:px-16"
              >
                <div className="text-white max-w-sm">
                  <motion.span 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="inline-block px-3 py-1 bg-white text-jumia-orange font-bold text-xs rounded-full mb-4 uppercase tracking-widest"
                  >
                    Mega Sale
                  </motion.span>
                  <motion.h2 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-5xl font-black mb-6 leading-tight"
                  >
                    MID-YEAR SALE <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-orange-200">UP TO 70% OFF</span>
                  </motion.h2>
                  <motion.button 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white text-jumia-orange px-8 py-3 rounded-md font-bold hover:scale-105 transition-transform shadow-lg"
                  >
                    Shop Now
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {[0, 1, 2].map((i) => (
                <button 
                  key={i}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${currentSlide === i ? 'bg-white w-6' : 'bg-white/40'}`}
                  onClick={() => setCurrentSlide(i)}
                />
              ))}
            </div>
            <button className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setCurrentSlide(prev => (prev - 1 + 3) % 3)}>
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setCurrentSlide(prev => (prev + 1) % 3)}>
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Right Static Banners */}
          <div className="hidden lg:flex lg:col-span-4 flex-col gap-4">
            <div className="flex-1 bg-white rounded-lg p-6 flex flex-col justify-center border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 text-jumia-orange mb-4">
                <Flame className="w-6 h-6" />
                <span className="font-bold text-lg uppercase">Flash Sale</span>
              </div>
              <h3 className="text-xl font-black mb-4">Ends in:</h3>
              <div className="flex gap-2 mb-6">
                <div className="bg-jumia-dark text-white w-12 h-12 flex items-center justify-center rounded font-bold text-xl">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <div className="text-2xl font-bold self-center">:</div>
                <div className="bg-jumia-dark text-white w-12 h-12 flex items-center justify-center rounded font-bold text-xl">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <div className="text-2xl font-bold self-center">:</div>
                <div className="bg-jumia-dark text-white w-12 h-12 flex items-center justify-center rounded font-bold text-xl text-jumia-orange">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
              </div>
              <button className="text-jumia-orange font-bold text-sm flex items-center gap-2 hover:translate-x-2 transition-transform">
                Browse Flash Deals <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex-1 bg-jumia-dark text-white rounded-lg p-6 flex flex-col justify-center border border-gray-800 shadow-sm overflow-hidden relative group">
              <div className="relative z-10">
                <h3 className="text-xl font-black mb-2">Jumia App</h3>
                <p className="text-sm text-gray-400 mb-6">Get app-only exclusive vouchers & deals!</p>
                <div className="flex items-center gap-3">
                  <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm group-hover:bg-jumia-orange transition-colors">
                    <Smartphone className="w-10 h-10" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Download for Free</p>
                    <p className="text-sm font-black">Save up to ₦10,000</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-jumia-orange rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            </div>
          </div>
        </section>

        {/* 5. CATEGORY ICON GRID */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-8">
          <div className="flex bg-white rounded-lg shadow-sm p-6 overflow-x-auto category-scroll gap-8 md:justify-around">
            {CATEGORIES.map((cat, i) => (
              <div key={i} className="flex flex-col items-center gap-3 group cursor-pointer flex-shrink-0">
                <div className={`${cat.color} w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-white scale-100 group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300 shadow-md`}>
                  <div className="w-8 h-8 opacity-80 bg-white/20 rounded-full"></div>
                </div>
                <span className="text-xs font-bold text-gray-600 group-hover:text-jumia-orange transition-colors">{cat.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 6. FLASH SALE SECTION */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-red-50">
            {/* Flash Sale Header */}
            <div className="bg-[#E61601] p-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-white rounded-full p-2">
                  <Flame className="w-6 h-6 text-[#E61601] fill-current" />
                </div>
                <h2 className="text-white text-xl font-black uppercase italic tracking-tighter">Flash Sales</h2>
                <div className="hidden md:flex items-center gap-2 text-white font-bold ml-4 border-l border-white/20 pl-4">
                   <span>Ends in: </span>
                   <span className="bg-white text-[#E61601] px-2 py-0.5 rounded text-sm">{String(timeLeft.hours).padStart(2, '0')}h : {String(timeLeft.minutes).padStart(2, '0')}m : {String(timeLeft.seconds).padStart(2, '0')}s</span>
                </div>
              </div>
              <a href="#" className="text-white font-bold text-sm flex items-center gap-1 hover:translate-x-1 transition-transform">
                SEE ALL <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            {/* Flash Sale Grid (Mobile Scrollable) */}
            <div className="p-4 flex overflow-x-auto category-scroll gap-4">
              {PRODUCTS.slice(0, 6).map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={() => addToCart(product)} isWishlisted={wishlist.includes(product.id)} onToggleWishlist={() => toggleWishlist(product.id)} />
              ))}
            </div>
          </div>
        </section>

        {/* 8. BANNER STRIP — PROMOTIONAL */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <BannerCard title="Fashion Extravaganza" subtitle="Upgrade your style" color="bg-pink-100" />
          <BannerCard title="Electronics Expo" subtitle="Get the latest gadgets" color="bg-blue-100" />
          <BannerCard title="Home Refresh Sale" subtitle="Decor you'll love" color="bg-green-100" />
        </section>

        {/* 7. FEATURED DEALS */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
              <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-jumia-orange" />
                Recommended For You
              </h2>
              <a href="#" className="text-jumia-orange font-bold text-sm">SEE ALL</a>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={() => addToCart(product)} isWishlisted={wishlist.includes(product.id)} onToggleWishlist={() => toggleWishlist(product.id)} />
              ))}
            </div>
          </div>
        </section>

        {/* 9. TOP SELLING BRANDS */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-8">
          <div className="bg-white rounded-lg shadow-sm p-6 overflow-hidden">
             <h3 className="text-center font-bold text-gray-400 uppercase tracking-widest text-xs mb-8">Official Stores</h3>
             <div className="flex overflow-x-auto category-scroll gap-12 items-center justify-between px-4">
               {['SAMSUNG', 'APPLE', 'NIKE', 'ADIDAS', 'LG', 'SONY', 'HP', 'TECNP'].map((brand, i) => (
                 <span key={i} className="text-xl md:text-3xl font-black text-gray-200 hover:text-jumia-orange transition-colors cursor-pointer flex-shrink-0">{brand}</span>
               ))}
             </div>
          </div>
        </section>

        {/* 10. WHY SHOP WITH JUMIA — TRUST BAR */}
        <section className="bg-gray-100 py-10 mt-8">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <TrustItem icon={<ShieldCheck className="w-8 h-8" />} title="100% Authentic" text="Direct from brands" />
            <TrustItem icon={<Truck className="w-8 h-8" />} title="Fast Delivery" text="To your doorstep" />
            <TrustItem icon={<RotateCcw className="w-8 h-8" />} title="Easy Returns" text="15-Day Policy" />
            <TrustItem icon={<Lock className="w-8 h-8" />} title="Secure Payment" text="Pay with confidence" />
          </div>
        </section>

        {/* 11. RECENTLY VIEWED / TRENDING NOW */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 mb-12">
          <div className="bg-white rounded-lg shadow-sm p-4 md:p-6 overflow-hidden">
            <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2 mb-6">
              Recently Viewed
            </h2>
            <div className="flex overflow-x-auto category-scroll gap-4 pb-2">
              {[PRODUCTS[8], PRODUCTS[10], PRODUCTS[3], PRODUCTS[5], PRODUCTS[0]].map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={() => addToCart(product)} isWishlisted={wishlist.includes(product.id)} onToggleWishlist={() => toggleWishlist(product.id)} />
              ))}
            </div>
          </div>
        </section>

        {/* 12. APP DOWNLOAD SECTION */}
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          <div className="bg-gradient-to-r from-jumia-orange to-orange-400 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row items-center relative gap-8 p-12">
             <div className="flex-1 text-white relative z-10 text-center md:text-left">
               <h2 className="text-3xl md:text-5xl font-black mb-4">The Jumia App in your pocket!</h2>
               <p className="text-white/80 text-lg mb-8 max-w-md">Download and get access to app-only flash sales & exclusive vouchers up to ₦15,000!</p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                 <button className="bg-jumia-dark text-white px-8 py-3 rounded-xl font-bold flex items-center gap-3 hover:scale-105 transition-transform">
                   <div className="w-6 h-6 bg-white/20 rounded"></div> App Store
                 </button>
                 <button className="bg-jumia-dark text-white px-8 py-3 rounded-xl font-bold flex items-center gap-3 hover:scale-105 transition-transform">
                    <div className="w-6 h-6 bg-white/20 rounded"></div> Google Play
                 </button>
               </div>
             </div>
             <div className="flex-1 flex justify-center relative">
               <div className="w-64 h-96 bg-jumia-dark rounded-[2.5rem] p-4 border-8 border-gray-900 shadow-2xl relative rotate-6 scale-90 md:scale-110">
                 <div className="w-1/3 h-1 bg-gray-800 mx-auto rounded-full mb-4"></div>
                 <div className="space-y-4">
                   <div className="w-full h-32 bg-jumia-orange rounded-2xl"></div>
                   <div className="w-full h-4 bg-gray-700 rounded"></div>
                   <div className="w-2/3 h-4 bg-gray-700 rounded"></div>
                   <div className="grid grid-cols-2 gap-2">
                     <div className="h-16 bg-gray-800 rounded-xl"></div>
                     <div className="h-16 bg-gray-800 rounded-xl"></div>
                   </div>
                 </div>
               </div>
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
             </div>
          </div>
        </section>

        {/* 13. NEWSLETTER SIGNUP */}
        <section className="bg-white border-y border-gray-100 py-16">
          <div className="max-w-3xl mx-auto px-4 text-center">
            {emailSubbed ? (
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center gap-4">
                <CheckCircle2 className="w-16 h-16 text-green-500" />
                <h3 className="text-2xl font-black">You're Subscribed!</h3>
                <p className="text-gray-500">Check your inbox for your first discount code.</p>
              </motion.div>
            ) : (
              <>
                <h2 className="text-3xl font-black mb-4">NEW TO JUMIA?</h2>
                <p className="text-gray-500 mb-8">Subscribe to our newsletter to get updates on our latest offers!</p>
                <form 
                  className="flex flex-col sm:flex-row gap-4"
                  onSubmit={(e) => { e.preventDefault(); setEmailSubbed(true); }}
                >
                  <input 
                    type="email" 
                    required
                    placeholder="Enter E-mail Address" 
                    className="flex-grow border-2 border-gray-200 rounded-lg px-6 py-4 focus:border-jumia-orange outline-none transition-all"
                  />
                  <button type="submit" className="bg-jumia-orange text-white font-black px-12 py-4 rounded-lg hover:bg-opacity-90 transition-all uppercase shadow-lg shadow-orange-100">
                    Male
                  </button>
                  <button type="submit" className="bg-jumia-orange text-white font-black px-12 py-4 rounded-lg hover:bg-opacity-90 transition-all uppercase shadow-lg shadow-orange-100">
                    Female
                  </button>
                </form>
                <div className="mt-8 flex items-center justify-center gap-2">
                  <input type="checkbox" id="terms" required className="accent-jumia-orange" />
                  <label htmlFor="terms" className="text-xs text-gray-400">I agree to Jumia's Privacy and Cookie Policy. You can unsubscribe from newsletters at any time.</label>
                </div>
              </>
            )}
          </div>
        </section>

      </main>

      {/* 14. FOOTER */}
      <footer className="bg-jumia-dark text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div>
            <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest mb-6">Need Help?</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">How to shop on Jumia?</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Delivery options and timelines</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">How to return a product?</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Corporate and bulk purchase</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest mb-6">About Jumia</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-jumia-orange transition-colors">About us</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Jumia careers</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">IPR Policy</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Terms and Conditions</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Privacy and Cookie Notice</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest mb-6">Make Money With Jumia</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Sell on Jumia</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Vendor Hub</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Affiliate Program</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Logistics Partner</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Influencer Program</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest mb-6">Jumia International</h4>
            <ul className="grid grid-cols-2 gap-3 text-sm">
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Algeria</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Egypt</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Ghana</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Ivory Coast</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Kenya</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Morocco</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Senegal</a></li>
              <li><a href="#" className="hover:text-jumia-orange transition-colors">Tunisia</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest mb-6">Join Us On</h4>
            <div className="flex gap-4 mb-8">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-jumia-orange transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-jumia-orange transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-jumia-orange transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-jumia-orange transition-colors"><Youtube className="w-5 h-5" /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-jumia-orange transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
            <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest mb-4">Payment Methods</h4>
            <div className="flex flex-wrap gap-2 opacity-50">
               <div className="w-10 h-6 bg-white rounded-sm"></div>
               <div className="w-10 h-6 bg-white rounded-sm"></div>
               <div className="w-10 h-6 bg-white rounded-sm"></div>
               <div className="w-10 h-6 bg-white rounded-sm"></div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
           <p className="text-gray-500 text-xs text-center md:text-left">© 2026 JUMIA Africa Clone. Built with ❤️ for excellence.</p>
           <div className="flex gap-6 text-xs text-gray-500 font-bold uppercase tracking-widest">
             <a href="#" className="hover:text-white transition-colors">Terms</a>
             <a href="#" className="hover:text-white transition-colors">Privacy</a>
             <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
           </div>
        </div>
      </footer>

      {/* --- FLOATING UI --- */}

      {/* Cart Notification Bar (Mobile Only) */}
      <div className="md:hidden sticky bottom-0 z-[100] bg-white border-t border-gray-200 p-3 flex items-center justify-around shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col items-center gap-1 text-jumia-orange">
          <Smartphone className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Shop</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
           <Search className="w-6 h-6" />
           <span className="text-[10px] font-bold uppercase">Search</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400 relative" onClick={() => setIsCartOpen(true)}>
           <ShoppingCart className="w-6 h-6" />
           {totalCartItems > 0 && <span className="absolute -top-1 -right-1 bg-jumia-orange text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center border border-white">{totalCartItems}</span>}
           <span className="text-[10px] font-bold uppercase">Cart</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
           <User className="w-6 h-6" />
           <span className="text-[10px] font-bold uppercase">Account</span>
        </div>
      </div>

      {/* Mini Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[110] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-xl font-black uppercase tracking-tight">Your Cart ({totalCartItems})</h3>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-6">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center gap-4 h-full opacity-30 select-none">
                    <ShoppingCart className="w-24 h-24" strokeWidth={1} />
                    <p className="font-bold text-lg">Your cart is empty!</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-4 group">
                      <div className={`w-20 h-20 ${item.imageColor} rounded-lg flex-shrink-0 flex items-center justify-center p-2`}>
                        <div className="w-10 h-10 bg-white/40 rounded-full"></div>
                      </div>
                      <div className="flex-grow">
                        <h4 className="text-sm font-bold truncate pr-6">{item.name}</h4>
                        <p className="text-xs text-gray-400 mb-2 uppercase tracking-wide">{item.category}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-black text-jumia-orange">{formatCurrency(item.price)}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-bold text-gray-400">Qty: {item.quantity}</span>
                            <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:bg-red-50 p-1.5 rounded transition-colors">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-gray-400 font-bold uppercase text-xs tracking-widest">Total Amount</span>
                  <span className="text-2xl font-black text-jumia-orange">{formatCurrency(totalCartAmount)}</span>
                </div>
                <button className="w-full bg-jumia-orange text-white py-4 rounded-xl font-black uppercase tracking-widest shadow-xl shadow-orange-100 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50" disabled={cart.length === 0}>
                  Checkout Now
                </button>
                <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-tight">
                  <Lock className="w-3 h-3" /> Secure Payment Guaranteed
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/70 z-[120] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-4/5 bg-white z-[130] shadow-2xl flex flex-col"
            >
              <div className="bg-jumia-orange p-8 text-white">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-3xl font-black tracking-tighter">JUMIA</span>
                  <button onClick={() => setIsMenuOpen(false)} className="bg-white/20 p-1.5 rounded-full"><X className="w-5 h-5" /></button>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"><User className="w-6 h-6" /></div>
                  <div>
                    <p className="font-bold">Welcome!</p>
                    <p className="text-xs text-white/70">Sign in to sync your cart</p>
                  </div>
                </div>
              </div>
              <div className="flex-grow overflow-y-auto p-6">
                <h4 className="footer-title text-gray-400 font-bold text-[10px] uppercase tracking-widest mb-4">Categories</h4>
                <div className="space-y-1">
                  {CATEGORIES.map((cat, i) => (
                    <button key={i} className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                      <span className="font-bold text-gray-700">{cat.name}</span>
                      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ))}
                </div>
                <hr className="my-6 border-gray-100" />
                <div className="space-y-4">
                  <a href="#" className="flex items-center gap-3 font-bold text-gray-700 p-2"><Heart className="w-5 h-5" /> Wishlist</a>
                  <a href="#" className="flex items-center gap-3 font-bold text-gray-700 p-2"><RotateCcw className="w-5 h-5" /> Recent Orders</a>
                  <a href="#" className="flex items-center gap-3 font-bold text-gray-700 p-2"><Smartphone className="w-5 h-5" /> Download App</a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toast Notifications */}
      <div className="fixed bottom-24 md:bottom-8 right-1/2 translate-x-1/2 md:translate-x-0 md:right-8 z-[200] flex flex-col gap-2">
        <AnimatePresence>
          {notifications.map((n) => (
            <motion.div 
              key={n.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-jumia-dark text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 min-w-[280px]"
            >
              <div className="bg-green-500 rounded-full p-1"><CheckCircle2 className="w-4 h-4" /></div>
              <span className="font-bold text-sm">{n.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}

// --- SUB COMPONENTS ---

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
  key?: React.Key;
}

function ProductCard({ product, onAddToCart, isWishlisted, onToggleWishlist }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-lg p-3 md:p-4 border border-gray-100 shadow-sm hover:shadow-xl transition-all relative group flex-shrink-0 w-40 md:w-auto"
    >
      {product.badge && (
        <span className="absolute top-2 left-2 z-10 bg-jumia-orange text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-tighter">
          {product.badge}
        </span>
      )}
      <button 
        onClick={onToggleWishlist}
        className="absolute top-2 right-2 z-10 p-1.5 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors"
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-300'}`} />
      </button>

      <div className={`product-image-placeholder ${product.imageColor} mb-4 relative overflow-hidden`}>
        <div className="w-16 h-16 bg-white/20 rounded-full scale-100 group-hover:scale-125 transition-transform"></div>
        {product.discount > 0 && (
          <div className="absolute top-0 right-0 bg-orange-100 text-jumia-orange px-2 py-1 rounded-bl-lg font-black text-xs">
            -{product.discount}%
          </div>
        )}
      </div>

      <div className="space-y-1">
        <h4 className="text-xs md:text-sm font-medium line-clamp-2 md:h-10 leading-tight mb-2">{product.name}</h4>
        <div className="flex flex-col gap-0.5">
          <span className="text-sm md:text-base font-black text-gray-900">{formatCurrency(product.price)}</span>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-gray-400 line-through">{formatCurrency(product.originalPrice)}</span>
            <span className="text-[10px] bg-orange-50 text-jumia-orange px-1 rounded font-bold">-{product.discount}%</span>
          </div>
        </div>
        <div className="flex items-center gap-1 mt-2">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className={`w-3 h-3 ${s <= Math.floor(product.rating) ? 'fill-jumia-orange text-jumia-orange' : 'text-gray-200'}`} />
            ))}
          </div>
          <span className="text-[10px] text-gray-400">({product.reviewCount})</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-50">
        <button 
          onClick={onAddToCart}
          className="w-full bg-jumia-orange text-white py-2.5 rounded font-black text-xs uppercase tracking-widest opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all shadow-lg shadow-orange-100"
        >
          Add To Cart
        </button>
      </div>
    </motion.div>
  );
}

interface TrustItemProps {
  icon: React.ReactNode;
  title: string;
  text: string;
}

function TrustItem({ icon, title, text }: TrustItemProps) {
  return (
    <div className="flex flex-col items-center text-center gap-3">
      <div className="bg-white p-4 rounded-full shadow-sm text-jumia-orange border border-gray-50 scale-100 hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <h4 className="font-black text-sm uppercase tracking-tight">{title}</h4>
        <p className="text-xs text-gray-500">{text}</p>
      </div>
    </div>
  );
}

function BannerCard({ title, subtitle, color }: { title: string, subtitle: string, color: string }) {
  return (
    <div className={`${color} rounded-xl p-8 relative overflow-hidden group cursor-pointer h-48 flex items-center`}>
      <div className="relative z-10 w-2/3">
        <h3 className="text-2xl font-black text-gray-900 leading-tight mb-4 group-hover:text-jumia-orange transition-colors">{title}</h3>
        <p className="text-sm font-bold text-gray-600 mb-6">{subtitle}</p>
        <button className="text-xs font-black uppercase tracking-widest border-b-2 border-jumia-dark pb-1 hover:border-jumia-orange transition-all">Shop Now</button>
      </div>
      <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-white/20 rounded-full group-hover:scale-110 transition-transform"></div>
    </div>
  );
}
