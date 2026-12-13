import { useCart } from "@/context/CartContext";
import { getBase44CartCheckoutUrl } from "@/data/products";
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export default function CartDrawer() {
  const { items, isCartOpen, closeCart, updateQuantity, removeFromCart, subtotal, totalCount, openCheckout } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-background text-foreground shadow-2xl flex flex-col border-l border-border">
          {/* Header */}
          <div className="p-6 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-primary/10 text-primary">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">/ Basket ({totalCount} {totalCount === 1 ? "item" : "items"})</p>
                <h2 className="text-[length:var(--text-h3)] font-heading font-medium text-foreground">Your Fudge Basket</h2>
              </div>
            </div>
            <button
              onClick={closeCart}
              className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-[length:var(--text-h3)] font-heading">Your basket is empty</h3>
                  <p className="font-mono text-xs text-muted-foreground mt-1 max-w-xs uppercase">
                    / Explore our handcrafted fudge & gourmet confections
                  </p>
                </div>
                <Link
                  to="/shop"
                  onClick={closeCart}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Explore Catalog <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              items.map((item) => {
                const optValues = item.selectedOptions
                  ? Object.values(item.selectedOptions).filter(Boolean).join(", ")
                  : "";
                const displayVariant = item.selectedVariant ? item.selectedVariant.name : optValues;

                return (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 rounded-[var(--radius-card)] bg-card border border-border hover:border-primary transition-colors relative group"
                  >
                    <Link
                      to={`/product/${item.product.slug}`}
                      onClick={closeCart}
                      className="w-20 h-20 rounded-[var(--radius-image)] overflow-hidden bg-muted flex-shrink-0"
                    >
                      <img
                        src={item.product.imageSrc}
                        alt={item.product.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <Link
                            to={`/product/${item.product.slug}`}
                            onClick={closeCart}
                            className="font-heading font-medium text-sm text-foreground hover:text-primary transition-colors line-clamp-1"
                          >
                            {item.product.title}
                          </Link>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {displayVariant && (
                          <p className="font-mono text-[11px] text-muted-foreground mt-0.5">
                            {displayVariant}
                          </p>
                        )}
                        <p className="font-mono text-[10px] uppercase text-muted-foreground">
                          Category: {item.product.category}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-2 border-t border-border">
                        <div className="flex items-center gap-2 border border-border rounded-full bg-background px-2 py-0.5">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono text-xs w-5 text-center font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-mono font-bold text-sm text-foreground">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {items.length > 0 && (
            <div className="p-6 border-t border-border bg-card space-y-4">
              <div className="space-y-2 font-mono text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-foreground text-sm">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span>Insulated Shipping:</span>
                  <span>{subtotal >= 75 ? "FREE" : "Calculated at checkout"}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Direct insulated shipping via Base44 Secure Checkout
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={openCheckout}
                  className="btn-secondary py-3 text-xs font-mono uppercase text-center"
                >
                  Cart Summary
                </button>
                <a
                  href={getBase44CartCheckoutUrl(items)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeCart}
                  className="btn-primary py-3 text-xs font-mono uppercase text-center inline-flex items-center justify-center gap-1"
                >
                  Base44 Checkout <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}