import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { products, categories } from "../data";

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get("category");
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = useMemo(() => {
    let result = [...products];
    
    if (categoryFilter) {
      result = result.filter(
        (p) => p.category.toLowerCase() === categoryFilter.toLowerCase()
      );
    }

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // featured - keep original order
        break;
    }

    return result;
  }, [categoryFilter, sortBy]);

  return (
    <div className="min-h-screen bg-black pt-8 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 border-b border-zinc-800 pb-8">
          <h1 className="text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl">
            {categoryFilter ? categoryFilter : "All Products"}
          </h1>
          <p className="mt-4 text-zinc-400">
            Showing {filteredProducts.length} results
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-64 shrink-0 space-y-8">
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
                <Filter className="h-4 w-4" /> Categories
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSearchParams({})}
                  className={`block text-sm transition-colors ${
                    !categoryFilter ? "text-white font-bold" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => setSearchParams({ category: cat.name.toLowerCase() })}
                    className={`block text-sm transition-colors ${
                      categoryFilter === cat.name.toLowerCase()
                        ? "text-white font-bold"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* We could add more filters here like Size, Color, Price Range */}
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="mb-8 flex items-center justify-between">
              <button className="flex items-center gap-2 text-sm font-medium text-white lg:hidden">
                <SlidersHorizontal className="h-4 w-4" /> Filters
              </button>
              
              <div className="flex items-center gap-4 ml-auto">
                <span className="text-sm text-zinc-500">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-zinc-900 border border-zinc-800 px-3 py-1.5 text-sm text-white outline-none focus:border-zinc-600"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <p className="text-lg text-zinc-400">No products found for this category.</p>
                <button
                  onClick={() => setSearchParams({})}
                  className="mt-4 text-sm font-bold uppercase tracking-wider text-white underline underline-offset-4"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
