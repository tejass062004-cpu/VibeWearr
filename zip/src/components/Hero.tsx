import { Link } from "react-router-dom";
import { motion } from "motion/react";

export function Hero() {
  return (
    <div className="relative h-[80vh] w-full overflow-hidden bg-zinc-950">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=2000"
          alt="Streetwear Fashion"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>
      
      <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl space-y-8"
        >
          <h1 className="text-5xl font-black uppercase tracking-tighter text-white sm:text-7xl lg:text-8xl">
            New Drop <br />
            <span className="text-transparent text-stroke-white text-stroke-2">Summer 2026</span>
          </h1>
          <p className="mx-auto max-w-xl text-lg text-zinc-300 sm:text-xl">
            Wear Your Vibe. Bold self-expression through oversized fits, graphic prints, and minimal aesthetics.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/shop"
              className="group relative inline-flex items-center justify-center overflow-hidden bg-white px-8 py-4 font-bold text-black transition-transform hover:scale-105 active:scale-95"
            >
              <span className="absolute inset-0 h-full w-full bg-zinc-200 transition-transform duration-300 ease-out group-hover:-translate-y-full" />
              <span className="absolute inset-0 h-full w-full bg-white transition-transform duration-300 ease-out translate-y-full group-hover:translate-y-0" />
              <span className="relative">Shop Collection</span>
            </Link>
            <Link
              to="/shop?category=hoodies"
              className="inline-flex items-center justify-center border border-zinc-700 bg-transparent px-8 py-4 font-bold text-white transition-colors hover:bg-zinc-800"
            >
              View Hoodies
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
