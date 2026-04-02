import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Hero } from "../components/Hero";
import { ProductCard } from "../components/ProductCard";
import { products, categories, reviews } from "../data";

export function Home() {
  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Hero />

      {/* Trending Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tighter text-white sm:text-4xl">
                Trending Now
              </h2>
              <p className="mt-2 text-zinc-400">The most hyped pieces this week.</p>
            </div>
            <Link
              to="/shop"
              className="hidden items-center gap-2 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:text-zinc-300 sm:flex"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-10 flex justify-center sm:hidden">
             <Link
              to="/shop"
              className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:text-zinc-300"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-zinc-950 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-black uppercase tracking-tighter text-white sm:text-4xl">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/shop?category=${category.name.toLowerCase()}`}
                className="group relative aspect-[4/5] overflow-hidden bg-zinc-900"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover opacity-60 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-transparent">
                  <h3 className="text-xl font-bold uppercase tracking-wider text-white drop-shadow-lg">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Limited Edition Banner */}
      <section className="relative py-32">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1617331721458-bd3bd3f9c7f8?auto=format&fit=crop&q=80&w=2000"
            alt="Limited Edition"
            className="h-full w-full object-cover opacity-30 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl space-y-6">
            <div className="inline-block bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
              Limited Drop
            </div>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-white sm:text-6xl">
              Midnight <br /> Collection
            </h2>
            <p className="text-lg text-zinc-300">
              Exclusive pieces dropping this Friday. Only 100 units per style. Don't miss out on the hype.
            </p>
            <button className="bg-white px-8 py-4 font-bold text-black transition-transform hover:scale-105 active:scale-95">
              Notify Me
            </button>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-black uppercase tracking-tighter text-white sm:text-4xl">
            The Vibe Check
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {reviews.map((review) => (
              <div key={review.id} className="flex flex-col gap-4 border border-zinc-800 bg-zinc-950 p-8">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < review.rating ? "fill-white text-white" : "text-zinc-700"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-lg font-medium text-white">"{review.text}"</p>
                <p className="text-sm text-zinc-500">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="py-24 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-white sm:text-4xl">
              @vibewear.official
            </h2>
            <p className="mt-2 text-zinc-400">Tag us to be featured.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
            {[
              "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
              "https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?auto=format&fit=crop&q=80&w=800",
              "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800",
              "https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800",
            ].map((img, i) => (
              <a key={i} href="#" className="group relative aspect-square overflow-hidden bg-zinc-900">
                <img
                  src={img}
                  alt={`Instagram post ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                  <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
