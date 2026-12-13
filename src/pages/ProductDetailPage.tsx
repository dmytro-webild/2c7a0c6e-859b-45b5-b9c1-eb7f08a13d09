import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductBySlug, getProductExternalUrl, PRODUCTS, type ProductVariant } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ArrowLeft, CheckCircle2, Plus, Minus, ExternalLink } from "lucide-react";
import Reveal from "@/components/kit/Reveal";

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");

  const { addToCart } = useCart();

  // Selected Option States
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    if (!product || !product.options) return {};
    const initial: Record<string, string> = {};
    product.options.forEach((opt) => {
      if (opt.values.length > 0) {
        initial[opt.name] = opt.values[0];
      }
    });
    return initial;
  });

  // Selected Variant
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(() => {
    if (product?.variants && product.variants.length > 0) {
      return product.variants[0];
    }
    return undefined;
  });

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"details" | "ingredients" | "pickup">("details");

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8 space-y-4 bg-background text-foreground">
        <h1 className="text-[length:var(--text-h2)] font-heading">Product Not Found</h1>
        <p className="font-mono text-xs text-muted-foreground">
          / The product flavor you are looking for is unavailable or may have been renamed.
        </p>
        <Link to="/shop" className="btn-primary">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;

  const handleOptionSelect = (optionName: string, value: string) => {
    setSelectedOptions((prev) => ({ ...prev, [optionName]: value }));

    if (product.variants) {
      const match = product.variants.find((v) => v.name === value);
      if (match) setSelectedVariant(match);
    }
  };

  return (
    <div className="min-h-svh bg-background text-foreground py-[var(--section-space)]">
      <div className="w-[var(--container)] mx-auto space-y-12">
        {/* Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between font-mono text-xs text-muted-foreground border-b border-border pb-4 gap-2">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 hover:text-foreground uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> / Catalog
          </Link>

          <div className="flex items-center gap-2 uppercase tracking-wider">
            <Link to="/shop" className="hover:text-foreground transition-colors">Shop</Link>
            <span>/</span>
            <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-foreground transition-colors">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-foreground font-semibold truncate max-w-[150px] sm:max-w-none">
              {product.title}
            </span>
          </div>
        </div>

        {/* Product Core Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-square rounded-[var(--radius-card)] overflow-hidden bg-card border border-border relative group">
              <img
                src={product.imageSrc}
                alt={product.imageAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-background/90 backdrop-blur-md font-mono text-xs uppercase font-semibold text-foreground tracking-wider border border-border">
                {product.category}
              </span>
              <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-emerald-600 text-white backdrop-blur-md font-mono text-xs uppercase font-semibold tracking-wider flex items-center gap-1.5 shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5" /> Fresh Batch
              </span>
            </div>

            <div className="p-4 rounded-[var(--radius-card)] bg-card border border-border font-mono text-xs text-muted-foreground flex items-center justify-between">
              <span>/ Authentic Product Photo</span>
              <span className="text-foreground font-semibold">Fudge Factory Catalog</span>
            </div>
          </div>

          {/* Product Details & Selection Column */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground">
                / Gourmet Confection
              </p>
              <h1 className="text-[length:var(--text-h1)] font-heading leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground">
                {product.title}
              </h1>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed font-sans">
                {product.description}
              </p>
            </div>

            {/* Price & Stock */}
            <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border flex items-center justify-between">
              <div>
                <span className="font-mono text-xs uppercase text-muted-foreground block">/ Current Price</span>
                <span className="text-2xl font-bold font-mono text-foreground">
                  ${currentPrice.toFixed(2)}
                </span>
              </div>
              <div className="text-right">
                <span className="font-mono text-xs text-emerald-600 bg-emerald-500/10 px-3 py-1 rounded-full font-medium inline-block uppercase">
                  {product.availability}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground block mt-1 uppercase">
                  Insulated Express Shipping
                </span>
              </div>
            </div>

            {/* Options Selector */}
            {product.options && product.options.length > 0 && (
              <div className="space-y-4 pt-2">
                {product.options.map((opt) => (
                  <div key={opt.name} className="space-y-2">
                    <label className="font-mono text-xs uppercase tracking-wider text-foreground block">
                      / Select {opt.name}:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {opt.values.map((val) => {
                        const isSelected = selectedOptions[opt.name] === val;
                        return (
                          <button
                            key={val}
                            onClick={() => handleOptionSelect(opt.name, val)}
                            className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all ${
                              isSelected
                                ? "btn-primary"
                                : "btn-secondary border border-border"
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity Selector & Action Buttons */}
            <div className="space-y-4 pt-4 border-t border-border">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Quantity:</span>
                <div className="flex items-center border border-border rounded-full bg-card px-3 py-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono text-sm font-bold w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => addToCart(product, quantity, selectedOptions, selectedVariant)}
                  className="btn-secondary py-3.5 text-xs text-center font-mono uppercase tracking-wider"
                >
                  Add To Basket
                </button>
                <a
                  href={getProductExternalUrl(product, selectedVariant, quantity, selectedOptions)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => addToCart(product, quantity, selectedOptions, selectedVariant)}
                  className="btn-primary py-3.5 text-xs text-center font-mono uppercase tracking-wider inline-flex items-center justify-center gap-1.5"
                >
                  Buy Now <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Tabbed Info (Details / Ingredients / Shipping) */}
            <div className="space-y-4 pt-6 border-t border-border">
              <div className="flex border-b border-border gap-6">
                <button
                  onClick={() => setActiveTab("details")}
                  className={`pb-3 font-mono text-xs uppercase tracking-wider border-b-2 transition-all ${
                    activeTab === "details"
                      ? "border-primary text-primary font-bold"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  / Details
                </button>
                <button
                  onClick={() => setActiveTab("ingredients")}
                  className={`pb-3 font-mono text-xs uppercase tracking-wider border-b-2 transition-all ${
                    activeTab === "ingredients"
                      ? "border-primary text-primary font-bold"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  / Ingredients & Allergens
                </button>
                <button
                  onClick={() => setActiveTab("pickup")}
                  className={`pb-3 font-mono text-xs uppercase tracking-wider border-b-2 transition-all ${
                    activeTab === "pickup"
                      ? "border-primary text-primary font-bold"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  / Shipping
                </button>
              </div>

              <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border text-xs leading-relaxed">
                {activeTab === "details" && (
                  <div className="space-y-2">
                    <p className="font-sans text-muted-foreground">{product.description}</p>
                    <ul className="font-mono text-[11px] text-muted-foreground space-y-1 list-disc list-inside pt-2">
                      <li>Crafted with traditional artisan methods</li>
                      <li>Packed in thermal freshness lining</li>
                      <li>Never refrigerated during storage</li>
                    </ul>
                  </div>
                )}

                {activeTab === "ingredients" && (
                  <div className="space-y-3 font-sans text-muted-foreground">
                    <div>
                      <strong className="font-mono uppercase text-foreground block mb-1">Ingredients:</strong>
                      <p>{product.ingredients || "Real farm cream, pure French butter, cane sugar, cocoa butter, natural vanilla extract."}</p>
                    </div>
                    {product.allergens && (
                      <div>
                        <strong className="font-mono uppercase text-foreground block mb-1">Allergen Notice:</strong>
                        <p className="text-destructive">{product.allergens}</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "pickup" && (
                  <div className="space-y-2 font-mono text-xs text-muted-foreground">
                    <p className="font-bold text-foreground">Available for immediate pickup at:</p>
                    <ul className="space-y-1.5 list-disc list-inside pt-1">
                      <li>Siesta Key: 5263 Ocean Blvd, FL</li>
                      <li>Bradenton Beach: 117 Bridge St, FL</li>
                      <li>Hampton Beach: 203 Ocean Blvd, NH</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Carousel / Grid */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6 pt-12 border-t border-border">
            <Reveal variant="fade">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground">
                / You Might Also Like
              </p>
              <h2 className="text-[length:var(--text-h2)] font-heading text-foreground">
                More Handcrafted Confections
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  className="group rounded-[var(--radius-card)] bg-card border border-border hover:border-primary transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <Link to={`/product/${rel.slug}`} className="block aspect-square overflow-hidden bg-muted">
                    <img
                      src={rel.imageSrc}
                      alt={rel.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <Link
                        to={`/product/${rel.slug}`}
                        className="font-heading text-base text-foreground hover:text-primary transition-colors line-clamp-1 block"
                      >
                        {rel.title}
                      </Link>
                      <span className="font-mono text-xs text-muted-foreground">{rel.priceFormatted}</span>
                    </div>
                    <Link
                      to={`/product/${rel.slug}`}
                      className="btn-secondary text-center text-xs py-2"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}