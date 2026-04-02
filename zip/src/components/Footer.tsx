import { Link } from "react-router-dom";
import { Instagram, Twitter, Youtube, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black pt-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-8">
          <div className="space-y-6 md:col-span-1">
            <Link to="/" className="text-2xl font-bold tracking-tighter">
              VibeWear<span className="text-zinc-500">.</span>
            </Link>
            <p className="text-sm text-zinc-400">
              Wear Your Vibe. Bold self-expression through oversized fits, graphic prints, and minimal aesthetics.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider">Shop</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link to="/shop" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/shop?category=t-shirts" className="hover:text-white transition-colors">T-Shirts</Link></li>
              <li><Link to="/shop?category=hoodies" className="hover:text-white transition-colors">Hoodies</Link></li>
              <li><Link to="/shop?category=sweatshirts" className="hover:text-white transition-colors">Sweatshirts</Link></li>
              <li><Link to="/shop?category=joggers" className="hover:text-white transition-colors">Joggers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider">Support</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider">Newsletter</h4>
            <p className="mb-4 text-sm text-zinc-400">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-zinc-900 px-4 py-2 text-sm text-white placeholder-zinc-500 outline-none focus:ring-1 focus:ring-white"
              />
              <button
                type="submit"
                className="flex items-center justify-center bg-white px-4 py-2 text-black transition-colors hover:bg-zinc-200"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between border-t border-zinc-800 py-8 md:flex-row">
          <p className="text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} VibeWear. All rights reserved.
          </p>
          <div className="mt-4 flex gap-4 text-sm text-zinc-500 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
