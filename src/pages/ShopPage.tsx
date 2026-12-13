import { useState, useMemo, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Search, ShoppingBag, ShieldCheck, Filter } from "lucide-react";
import Reveal from "@/components/kit/Reveal";

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-low" | "price-high" | "name">("featured");

  const { addToCart } = useCart();

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat && CATEGORIES.includes(cat as typeof CATEGORIES[number])) {
      setActiveCategory(cat);
    } else if (!cat) {
      setActiveCategory("All");
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (cat === "All") {
      searchParams.delete("category");
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    const sorted = [...result];
    if (sortBy === "price-low") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    return sorted;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <div className="min-h-svh bg-background text-foreground py-[var(--section-space)]">
      <div className="w-[var(--container)] mx-auto space-y-12">
        {/* Header Hero */}
        <Reveal variant="fade" className="text-center max-w-3xl mx-auto space-y-4">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground">
            / Complete Product Catalog ({PRODUCTS.length} Flavors & Confections)
          </p>
          <h1 className="text-[length:var(--text-h1)] font-heading leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground">
            Handcrafted Confections & Artisan Fudge
          </h1>
          <p className="text-[length:var(--text-body)] text-muted-foreground font-sans max-w-2xl mx-auto leading-relaxed">
            Every slab of fudge, Dubai chocolate bar, and gourmet treat is churned daily with pure farm butter, 
            rich cocoa, and traditional copper kettles across our Siesta Key, Bradenton Beach, and Hampton Beach kitchens.
          </p>
        </Reveal>

        {/* Filter Controls Bar */}
        <div className="space-y-6">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none border-b border-border">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all whitespace-nowrap flex-shrink-0 ${
                  activeCategory === cat
                    ? "btn-primary"
                    : "btn-secondary border border-border"
                }`}
              >
                {cat} {cat === "All" ? `(${PRODUCTS.length})` : `(${PRODUCTS.filter(p => p.category === cat).length})`}
              </button>
            ))}
          </div>

          {/* Search & Sort Row */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search flavors, ingredients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-card border border-border rounded-full pl-10 pr-4 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort & Count */}
            <div className="flex items-center justify-between w-full sm:w-auto gap-4">
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                Showing {filteredProducts.length} of {PRODUCTS.length} products
              </span>

              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-muted-foreground" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "featured" | "price-low" | "price-high" | "name")}
                  className="bg-card border border-border rounded-full px-4 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name (A-Z)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 space-y-4 border border-dashed border-border rounded-[var(--radius-card)] p-8 bg-card">
            <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto" />
            <h3 className="text-[length:var(--text-h3)] font-heading">No products match your filter</h3>
            <p className="font-mono text-xs text-muted-foreground">
              Try adjusting your search query or select another category above.
            </p>
            <button
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
                setSearchParams({});
              }}
              className="btn-secondary px-5 py-2"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group rounded-[var(--radius-card)] bg-card border border-border hover:border-primary transition-all duration-300 flex flex-col overflow-hidden relative"
              >
                {/* Image & Badges */}
                <Link
                  to={`/product/${product.slug}`}
                  className="block aspect-square overflow-hidden bg-muted relative"
                >
                  <img
                    src={product.imageSrc}
                    alt={product.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                    <span className="px-2.5 py-1 rounded-full bg-background/90 backdrop-blur-md font-mono text-[10px] uppercase text-foreground tracking-wider border border-border">
                      {product.category}
                    </span>
                  </div>
                  {product.inStock && (
                    <div className="absolute top-3 right-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block ring-4 ring-background/60" title="In Stock" />
                    </div>
                  )}
                </Link>

                {/* Info Container */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <Link
                      to={`/product/${product.slug}`}
                      className="font-heading font-medium text-[length:var(--text-h3)] leading-tight text-foreground hover:text-primary transition-colors line-clamp-1 block"
                    >
                      {product.title}
                    </Link>
                    <p className="text-xs text-muted-foreground font-sans leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-mono text-[10px] uppercase text-muted-foreground block">Price</span>
                        <span className="font-mono font-bold text-base text-foreground">
                          {product.priceFormatted}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded uppercase">
                        In Stock
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        to={`/product/${product.slug}`}
                        className="btn-secondary text-center text-xs"
                      >
                        Details
                      </Link>
                      <button
                        onClick={() => addToCart(product, 1)}
                        className="btn-primary text-center text-xs"
                      >
                        Add +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quality Guarantee Footer Note */}
        <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-foreground">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-primary flex-shrink-0" />
            <div>
              <p className="font-bold uppercase tracking-wider text-foreground">Grandma's 100% Quality & Freshness Guarantee</p>
              <p className="text-muted-foreground font-sans">Every treat is churned fresh with real farm cream & French butter. Shipped insulated nationwide.</p>
            </div>
          </div>
          <a href="/#contact-reserve-form" className="btn-secondary whitespace-nowrap text-xs">
            Custom Event Orders →
          </a>
        </div>
      </div>
    </div>
  );
}