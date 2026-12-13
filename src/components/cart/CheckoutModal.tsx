import { useState, type FormEvent } from "react";
import { useCart } from "@/context/CartContext";
import { getBase44CartCheckoutUrl } from "@/data/products";
import { X, CheckCircle2, Lock, ExternalLink } from "lucide-react";

export default function CheckoutModal() {
  const { items, isCheckoutOpen, closeCheckout, subtotal, clearCart } = useCart();
  const [fulfillment, setFulfillment] = useState<"shipping" | "pickup">("shipping");
  const [pickupLocation, setPickupLocation] = useState("Fulfillment Hub – Sarasota Express Center, FL");
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [stripeTxId, setStripeTxId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "FL",
    zip: "",
    cardNumber: "4242 •••• •••• 4242",
    cardExpiry: "12/28",
    cardCvc: "123",
  });

  if (!isCheckoutOpen) return null;

  const shippingCost = fulfillment === "shipping" ? (subtotal >= 75 ? 0 : 8.99) : 0;
  const tax = subtotal * 0.07;
  const grandTotal = subtotal + shippingCost + tax;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      const generatedId = "FF-B44-" + Math.floor(100000 + Math.random() * 900000);
      const generatedTx = "b44_pi_test_" + Math.random().toString(36).substring(2, 12);
      setOrderId(generatedId);
      setStripeTxId(generatedTx);
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 600);
  };

  const handleClose = () => {
    setIsSuccess(false);
    closeCheckout();
  };

  return (
    <div className="fixed inset-0 z-[1000] overflow-y-auto bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-background text-foreground w-full max-w-2xl rounded-[var(--radius-card)] border border-border shadow-2xl overflow-hidden relative my-8">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                / Order Confirmed
              </p>
              <h2 className="text-[length:var(--text-h2)] font-heading font-medium">Thank you for your order!</h2>
              <p className="text-sm text-muted-foreground font-sans max-w-md mx-auto">
                Order <strong className="font-mono text-foreground">{orderId}</strong> has been received. A receipt has been sent to{" "}
                <strong className="text-foreground">{formData.email || "your email"}</strong>.
              </p>
            </div>

            <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border text-left max-w-md mx-auto space-y-2 font-mono text-xs text-foreground">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment Processor:</span>
                <span className="font-semibold text-emerald-600">Base44 / Stripe (Test Mode)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Stripe Account:</span>
                <span className="font-semibold text-foreground">acct_fudgefactory</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Stripe Payment Ref:</span>
                <span className="font-semibold text-foreground">{stripeTxId}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-2">
                <span className="text-muted-foreground">Fulfillment Method:</span>
                <span className="font-semibold uppercase">{fulfillment}</span>
              </div>
              {fulfillment === "pickup" ? (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pickup Location:</span>
                  <span className="font-semibold text-right">{pickupLocation}</span>
                </div>
              ) : (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery Address:</span>
                  <span className="font-semibold text-right">
                    {formData.address}, {formData.city}, {formData.state} {formData.zip}
                  </span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-border font-sans font-medium">
                <span>Total Paid:</span>
                <span className="font-mono font-bold text-foreground">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="btn-primary px-8 py-3 rounded-full text-xs font-mono uppercase"
            >
              Back to Store
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="divide-y divide-border">
            {/* Header */}
            <div className="p-6 bg-card border-b border-border">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-full bg-primary/10 text-primary">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">/ Secure Checkout</p>
                  <h2 className="text-[length:var(--text-h2)] font-heading font-medium text-foreground">Complete Your Order</h2>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Order Items Brief */}
              <div className="p-4 rounded-[var(--radius-card)] bg-card border border-border space-y-2 font-mono">
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold flex items-center justify-between">
                  <span>/ Summary ({items.length} items)</span>
                  <span className="text-foreground">${subtotal.toFixed(2)}</span>
                </div>
                <div className="max-h-28 overflow-y-auto space-y-1.5 pr-1 text-xs">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span className="truncate max-w-[280px]">
                        {item.quantity}x {item.product.title}
                        {item.selectedVariant ? ` (${item.selectedVariant.name})` : ""}
                      </span>
                      <span className="font-mono text-foreground font-semibold">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fulfillment Switcher */}
              <div className="space-y-3 font-mono">
                <label className="text-xs uppercase tracking-wider text-foreground block font-semibold">
                  / Fulfillment Method:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFulfillment("shipping")}
                    className={`p-3 rounded-full text-xs uppercase tracking-wider transition-all ${
                      fulfillment === "shipping"
                        ? "btn-primary"
                        : "btn-secondary border border-border"
                    }`}
                  >
                    Direct Shipping
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment("pickup")}
                    className={`p-3 rounded-full text-xs uppercase tracking-wider transition-all ${
                      fulfillment === "pickup"
                        ? "btn-primary"
                        : "btn-secondary border border-border"
                    }`}
                  >
                    Store Pickup
                  </button>
                </div>
              </div>

              {fulfillment === "pickup" && (
                <div className="space-y-2 font-mono">
                  <label className="text-xs uppercase tracking-wider text-muted-foreground block">
                    Select Pickup Location:
                  </label>
                  <select
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className="w-full bg-card border border-border rounded-full px-4 py-2 text-xs font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                  >
                    <option value="Fulfillment Hub – Sarasota Express Center, FL">Fulfillment Hub – Sarasota Express Center, FL</option>
                    <option value="Fulfillment Hub – Tampa Regional Center, FL">Fulfillment Hub – Tampa Regional Center, FL</option>
                  </select>
                </div>
              )}

              {/* Contact Info */}
              <div className="space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-wider text-foreground font-semibold border-b border-border pb-2">
                  / Contact Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-card border border-border rounded-full px-4 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-card border border-border rounded-full px-4 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-card border border-border rounded-full px-4 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary sm:col-span-2"
                  />
                </div>
              </div>

              {/* Delivery Address (if shipping) */}
              {fulfillment === "shipping" && (
                <div className="space-y-4">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-foreground font-semibold border-b border-border pb-2">
                    / Shipping Address
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Street Address *"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="bg-card border border-border rounded-full px-4 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary sm:col-span-3"
                    />
                    <input
                      type="text"
                      required
                      placeholder="City *"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="bg-card border border-border rounded-full px-4 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <input
                      type="text"
                      required
                      placeholder="State *"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="bg-card border border-border rounded-full px-4 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <input
                      type="text"
                      required
                      placeholder="ZIP Code *"
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className="bg-card border border-border rounded-full px-4 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              )}

              {/* Payment Info */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-foreground font-semibold">
                    / Payment Method (Base44 Stripe Test Account)
                  </h3>
                  <span className="font-mono text-[10px] text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded uppercase font-semibold">
                    Stripe acct_fudgefactory
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    className="bg-card border border-border rounded-full px-4 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary col-span-3"
                  />
                  <input
                    type="text"
                    required
                    value={formData.cardExpiry}
                    onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                    className="bg-card border border-border rounded-full px-4 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <input
                    type="text"
                    required
                    value={formData.cardCvc}
                    onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                    className="bg-card border border-border rounded-full px-4 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Total & Submit Footer */}
            <div className="p-6 bg-card border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="font-mono text-xs text-muted-foreground">
                <div>Subtotal: ${subtotal.toFixed(2)}</div>
                <div>Shipping: ${shippingCost.toFixed(2)}</div>
                <div className="text-foreground font-bold text-sm">Grand Total: ${grandTotal.toFixed(2)}</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="btn-primary w-full sm:w-auto px-6 py-3 font-mono text-xs uppercase text-center inline-flex items-center justify-center gap-1.5"
                >
                  {isProcessing ? "Processing Stripe..." : "Pay via Stripe Test Checkout"}
                </button>
                <a
                  href={getBase44CartCheckoutUrl(items)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full sm:w-auto px-6 py-3 font-mono text-xs uppercase text-center inline-flex items-center justify-center gap-1.5"
                >
                  Base44 Checkout <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}