import { ShoppingCart, Heart, Search, Menu, User } from "lucide-react";
import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Announcement Bar */}
      <div className="bg-white px-4 py-2 text-center text-xs font-bold uppercase tracking-widest text-black sm:text-sm">
        🔥 MAIN CHARACTER ENERGY: BUY 2 GET 1 FREE. USE CODE: <span className="text-red-600">VIBECHECK</span> 🔥
      </div>
      
      <nav className="border-b border-zinc-800 bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button className="p-2 text-zinc-400 hover:text-white md:hidden">
            <Menu className="h-6 w-6" />
          </button>
          <Link to="/" className="text-2xl font-bold tracking-tighter text-white">
            VibeWear<span className="text-zinc-500">.</span>
          </Link>
        </div>

        <div className="hidden md:flex md:gap-8">
          <Link to="/" className="text-sm font-medium text-white transition-colors hover:text-zinc-300">
            Home
          </Link>
          <Link to="/shop" className="text-sm font-medium text-zinc-400 transition-colors hover:text-white">
            Shop
          </Link>
          <Link to="/shop?category=hoodies" className="text-sm font-medium text-zinc-400 transition-colors hover:text-white">
            Hoodies
          </Link>
          <Link to="/shop?category=t-shirts" className="text-sm font-medium text-zinc-400 transition-colors hover:text-white">
            T-Shirts
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-zinc-400 hover:text-white">
            <Search className="h-5 w-5" />
          </button>
          <button className="hidden p-2 text-zinc-400 hover:text-white sm:block">
            <User className="h-5 w-5" />
          </button>
          <button className="hidden p-2 text-zinc-400 hover:text-white sm:block">
            <Heart className="h-5 w-5" />
          </button>
          <button className="relative p-2 text-zinc-400 hover:text-white">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-bold text-black">
              2
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
