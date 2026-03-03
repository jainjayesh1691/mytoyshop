import React from 'react';
import { Search, User, Heart, ShoppingCart, ChevronDown, Star, ArrowRight, Facebook, Instagram, Twitter, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

// --- Types ---
interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  tag?: string;
  rating: number;
}

interface Category {
  id: number;
  name: string;
  image: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

interface Blog {
  id: number;
  title: string;
  date: string;
  image: string;
  excerpt: string;
}

// --- Mock Data ---
const CATEGORIES: Category[] = [
  { id: 1, name: "Games and Puzzles", image: "https://picsum.photos/seed/puzzle/200/200" },
  { id: 2, name: "Dolls & Action Figures", image: "https://picsum.photos/seed/doll/200/200" },
  { id: 3, name: "Hobbies & Collectibles", image: "https://picsum.photos/seed/lego/200/200" },
  { id: 4, name: "Learning Toys", image: "https://picsum.photos/seed/science/200/200" },
  { id: 5, name: "Magnets & Building", image: "https://picsum.photos/seed/blocks/200/200" },
  { id: 6, name: "Pretend Play", image: "https://picsum.photos/seed/kitchen/200/200" },
];

const DEALS: Product[] = [
  { id: 1, name: "LEGO City Gaming Tournament Truck", price: 65.40, originalPrice: 76.90, image: "https://picsum.photos/seed/lego1/400/400", tag: "SALE", rating: 5 },
  { id: 2, name: "Monkie Kid Monkey King Ultra Mech", price: 206.90, originalPrice: 229.90, image: "https://picsum.photos/seed/lego2/400/400", tag: "SALE", rating: 4 },
  { id: 3, name: "Heartlake International School", price: 137.90, originalPrice: 171.90, image: "https://picsum.photos/seed/lego3/400/400", tag: "SALE", rating: 5 },
];

const FEATURED: Product[] = [
  { id: 4, name: "LEGO Super Heroes Ghost Rider", price: 10.00, image: "https://picsum.photos/seed/lego4/400/400", rating: 5 },
  { id: 5, name: "Gaming Tournament Truck", price: 65.40, originalPrice: 76.90, image: "https://picsum.photos/seed/lego5/400/400", tag: "SALE", rating: 4 },
  { id: 6, name: "Monkey King Ultra Mech", price: 206.90, originalPrice: 229.90, image: "https://picsum.photos/seed/lego6/400/400", tag: "SALE", rating: 5 },
  { id: 7, name: "Heartlake International School", price: 137.90, originalPrice: 171.90, image: "https://picsum.photos/seed/lego7/400/400", tag: "SALE", rating: 5 },
];

const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Nurul A.", role: "Parent", content: "Finally found a reliable online toy shop in Singapore. The product pages have clear info and the toys feel high-quality. My twin girls adore their new dolls!", avatar: "https://i.pravatar.cc/150?u=nurul", rating: 5 },
  { id: 2, name: "Alicia Ng", role: "Parent", content: "MyToyShop never disappoints. I ordered a birthday gift last minute and it arrived the next day. The packaging was perfect and the toys are authentic.", avatar: "https://i.pravatar.cc/150?u=alicia", rating: 5 },
  { id: 3, name: "Jonathan Lee", role: "Collector", content: "Love the variety of toys available here. Everything from educational kits to plushies. Customer service was super responsive too.", avatar: "https://i.pravatar.cc/150?u=jonathan", rating: 4 },
];

const BLOGS: Blog[] = [
  { id: 1, title: "Back-To-School 2026 (Singapore): The Toy Checklist", date: "March 1, 2026", image: "https://picsum.photos/seed/blog1/600/400", excerpt: "Today's kids are smarter and more curious than ever. Our toys help channel their energy..." },
  { id: 2, title: "2026 Screen-Free Play Reset: A 14-Day Toy Plan", date: "Feb 25, 2026", image: "https://picsum.photos/seed/blog2/600/400", excerpt: "Plan that replaces Doom Scrolling with Building, Puzzles, and Pretend Play..." },
  { id: 3, title: "Build Your Own CNY Decorations With LEGO", date: "Feb 15, 2026", image: "https://picsum.photos/seed/blog3/600/400", excerpt: "Lanterns, Zodiac Animals, and A Mini 'Spring Festival' Scene..." },
];

// --- Components ---

const Navbar = () => (
  <header className="sticky top-0 z-50 bg-white shadow-sm">
    <div className="bg-primary text-white py-1 text-center text-xs font-medium tracking-wide">
      FREE SHIPPING ON ORDERS OVER $50! 🚚
    </div>
    <div className="container-custom py-4 flex items-center justify-between gap-8">
      {/* Logo */}
      <div className="flex-shrink-0 flex items-center gap-2">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">T</div>
        <span className="text-2xl font-black tracking-tighter text-primary">MYTOYSHOP</span>
      </div>

      {/* Search Bar - Prominent */}
      <div className="hidden md:flex flex-1 max-w-xl relative">
        <input 
          type="text" 
          placeholder="Search for LEGO, Barbie, Puzzles..." 
          className="w-full pl-4 pr-12 py-2.5 bg-slate-100 border-none rounded-full focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm"
        />
        <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors">
          <Search size={18} />
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6 text-slate-600">
        <button className="hidden lg:flex items-center gap-2 hover:text-primary transition-colors">
          <User size={20} />
          <span className="text-sm font-medium">Account</span>
        </button>
        <button className="relative hover:text-primary transition-colors">
          <Heart size={20} />
          <span className="absolute -top-2 -right-2 w-4 h-4 bg-primary text-white text-[10px] flex items-center justify-center rounded-full">0</span>
        </button>
        <button className="relative hover:text-primary transition-colors">
          <ShoppingCart size={20} />
          <span className="absolute -top-2 -right-2 w-4 h-4 bg-secondary text-white text-[10px] flex items-center justify-center rounded-full">3</span>
        </button>
      </div>
    </div>

    {/* Secondary Nav */}
    <nav className="border-t border-slate-100 hidden md:block">
      <div className="container-custom py-3 flex items-center justify-center gap-8 text-sm font-semibold text-slate-700 uppercase tracking-wider">
        <a href="#" className="text-primary">Home</a>
        <a href="#" className="hover:text-primary transition-colors">Shop</a>
        <a href="#" className="hover:text-primary transition-colors">About</a>
        <a href="#" className="hover:text-primary transition-colors">Blog</a>
        <a href="#" className="hover:text-primary transition-colors flex items-center gap-1">
          Categories <ChevronDown size={14} />
        </a>
        <a href="#" className="hover:text-primary transition-colors">Brands</a>
        <a href="#" className="text-secondary font-bold">Deals</a>
      </div>
    </nav>
  </header>
);

const Hero = () => (
  <section className="relative bg-[#E3F2FD] overflow-hidden">
    <div className="container-custom py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1 text-center md:text-left z-10">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6"
        >
          SINGAPORE'S #1 TOY DESTINATION
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-6"
        >
          Where Every Toy <br />
          <span className="text-primary">Sparks a Smile!</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-slate-600 mb-10 max-w-lg"
        >
          Explore Singapore's ultimate destination for creative toys, games, and collectibles made to inspire endless adventures.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center justify-center md:justify-start gap-4"
        >
          <button className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
            Shop Now <ArrowRight size={20} />
          </button>
          <button className="px-8 py-4 bg-white text-secondary border-2 border-secondary rounded-full font-bold text-lg hover:bg-secondary/5 transition-all">
            View Deals
          </button>
        </motion.div>
      </div>
      <div className="flex-1 relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <img 
            src="https://picsum.photos/seed/toyhero/800/600" 
            alt="Toys" 
            className="rounded-3xl shadow-2xl rotate-2"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-primary rounded-full opacity-10 blur-3xl"></div>
      </div>
    </div>
  </section>
);

const TrustBar = () => (
  <div className="bg-white border-b border-slate-100 py-8">
    <div className="container-custom grid grid-cols-1 sm:grid-cols-3 gap-8">
      <div className="flex items-center gap-4 justify-center">
        <div className="p-3 bg-primary/10 text-primary rounded-2xl">
          <Truck size={24} />
        </div>
        <div>
          <h4 className="font-bold text-slate-900">Fast Shipping</h4>
          <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Next day delivery available</p>
        </div>
      </div>
      <div className="flex items-center gap-4 justify-center">
        <div className="p-3 bg-secondary/10 text-secondary rounded-2xl">
          <ShieldCheck size={24} />
        </div>
        <div>
          <h4 className="font-bold text-slate-900">Secure Payment</h4>
          <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">100% encrypted checkout</p>
        </div>
      </div>
      <div className="flex items-center gap-4 justify-center">
        <div className="p-3 bg-accent/10 text-accent rounded-2xl">
          <RotateCcw size={24} />
        </div>
        <div>
          <h4 className="font-bold text-slate-900">Easy Returns</h4>
          <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">30-day money back guarantee</p>
        </div>
      </div>
    </div>
  </div>
);

const CategorySection = () => (
  <section className="py-20 bg-surface">
    <div className="container-custom">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-black text-slate-900 mb-2">Shop by Category</h2>
        <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {CATEGORIES.map((cat) => (
          <motion.div 
            key={cat.id}
            whileHover={{ y: -5 }}
            className="group cursor-pointer text-center"
          >
            <div className="aspect-square rounded-full overflow-hidden border-4 border-white shadow-md group-hover:shadow-xl group-hover:border-primary/20 transition-all mb-4">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h3 className="font-bold text-slate-800 text-sm group-hover:text-primary transition-colors px-2 leading-tight">
              {cat.name}
            </h3>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ProductCard = ({ product }: { product: Product }) => (
  <motion.div 
    whileHover={{ y: -8 }}
    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
  >
    <div className="relative aspect-square overflow-hidden bg-slate-50">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        referrerPolicy="no-referrer"
      />
      {product.tag && (
        <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-white text-[10px] font-black rounded-full shadow-lg">
          {product.tag}
        </span >
      )}
      <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm text-slate-400 rounded-full hover:text-primary transition-colors opacity-0 group-hover:opacity-100">
        <Heart size={18} />
      </button>
    </div>
    <div className="p-5">
      <div className="flex items-center gap-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={12} className={i < product.rating ? "fill-accent text-accent" : "text-slate-200"} />
        ))}
      </div>
      <h3 className="font-bold text-slate-900 mb-3 line-clamp-2 h-10 leading-tight">
        {product.name}
      </h3>
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span className="text-lg font-black text-slate-900">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-xs text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        <button className="p-2.5 bg-secondary text-white rounded-xl hover:bg-secondary/90 transition-colors shadow-lg shadow-secondary/20">
          <ShoppingCart size={18} />
        </button>
      </div>
    </div>
  </motion.div>
);

const DealsSection = () => (
  <section className="py-20 overflow-hidden">
    <div className="container-custom">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Hot Deals 🔥</h2>
          <p className="text-slate-500 font-medium">Grab them before they're gone!</p>
        </div>
        <a href="#" className="text-primary font-bold flex items-center gap-1 hover:underline">
          View All <ArrowRight size={16} />
        </a>
      </div>
      
      {/* Mobile Horizontal Scroll / Desktop Grid */}
      <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto no-scrollbar pb-6 -mx-4 px-4 md:mx-0 md:px-0">
        <div className="flex-shrink-0 w-[280px] md:w-auto bg-primary/5 rounded-3xl p-8 flex flex-col justify-center items-center text-center border-2 border-dashed border-primary/20">
          <span className="text-6xl font-black text-primary mb-4">20%</span>
          <h3 className="text-2xl font-black text-slate-900 mb-4">Off for this collection</h3>
          <button className="px-6 py-3 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition-all">
            See All
          </button>
        </div>
        {DEALS.map((product) => (
          <div key={product.id} className="flex-shrink-0 w-[280px] md:w-auto">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FeaturedSection = () => (
  <section className="py-20 bg-surface">
    <div className="container-custom">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-black text-slate-900 mb-2">Featured Products</h2>
        <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {FEATURED.map((product) => (
          <div key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TestimonialsSection = () => (
  <section className="py-20">
    <div className="container-custom">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-black text-slate-900 mb-2">What Parents Say</h2>
        <p className="text-slate-500 font-medium">Trusted by thousands of families in Singapore</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((t) => (
          <div key={t.id} className="bg-surface p-8 rounded-3xl relative">
            <div className="flex items-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < t.rating ? "fill-accent text-accent" : "text-slate-200"} />
              ))}
            </div>
            <p className="text-slate-600 italic mb-8 leading-relaxed">"{t.content}"</p>
            <div className="flex items-center gap-4">
              <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
              <div>
                <h4 className="font-bold text-slate-900">{t.name}</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Newsletter = () => (
  <section className="py-20">
    <div className="container-custom">
      <div className="bg-secondary rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>
        
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Save More on Every Purchase!</h2>
          <p className="text-white/80 text-lg mb-10">Join our mailing list for exclusive vouchers & early-bird offers.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Your Email Here" 
              className="flex-1 px-8 py-4 bg-white rounded-full outline-none focus:ring-4 focus:ring-white/20 font-medium"
            />
            <button className="px-10 py-4 bg-primary text-white rounded-full font-black hover:bg-primary/90 transition-all shadow-xl shadow-primary/20">
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-900 text-white pt-20 pb-10">
    <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">T</div>
          <span className="text-2xl font-black tracking-tighter text-white">MYTOYSHOP</span>
        </div>
        <p className="text-slate-400 mb-8 leading-relaxed">
          Today's kids are smarter and more curious than ever. Our toys help channel their energy into fun, meaningful learning.
        </p>
        <div className="flex items-center gap-4">
          <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
            <Facebook size={20} />
          </a>
          <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
            <Instagram size={20} />
          </a>
          <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
            <Twitter size={20} />
          </a>
        </div>
      </div>
      
      <div>
        <h4 className="text-lg font-bold mb-8">Information</h4>
        <ul className="space-y-4 text-slate-400">
          <li>293 Holland Road, #02-12 Jelita Mall, Singapore</li>
          <li>mytoyshop52@gmail.com</li>
          <li>+65 9127 3521</li>
        </ul>
      </div>

      <div>
        <h4 className="text-lg font-bold mb-8">Shop</h4>
        <ul className="space-y-4 text-slate-400">
          <li><a href="#" className="hover:text-primary transition-colors">Shop by Category</a></li>
          <li><a href="#" className="hover:text-primary transition-colors">Shop by Brands</a></li>
          <li><a href="#" className="hover:text-primary transition-colors">Shop by Gender</a></li>
          <li><a href="#" className="hover:text-primary transition-colors">Shop by Age</a></li>
        </ul>
      </div>

      <div>
        <h4 className="text-lg font-bold mb-8">Pages</h4>
        <ul className="space-y-4 text-slate-400">
          <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
          <li><a href="#" className="hover:text-primary transition-colors">FAQs</a></li>
          <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
        </ul>
      </div>
    </div>
    
    <div className="container-custom pt-10 border-t border-white/5 text-center text-slate-500 text-sm">
      <p>Copyright © 2026 MyToyShop. All rights reserved.</p>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <CategorySection />
        <DealsSection />
        <FeaturedSection />
        <TestimonialsSection />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
