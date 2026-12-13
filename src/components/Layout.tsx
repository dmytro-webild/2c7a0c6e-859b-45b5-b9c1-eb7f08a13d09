import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";
import CheckoutModal from "@/components/cart/CheckoutModal";

export default function Layout() {
  return (
    <CartProvider>
      <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="deep" data-pattern="none">
        <header data-webild-section="Header">
          <NavbarSlashLinks
            brand="Fudge Factory"
            navItems={[
              {
                name: "Shop Catalog",
                href: "/shop"
              },
              {
                name: "Flavors",
                href: "/#product"
              },
              {
                name: "Gift Boxes",
                href: "/#pricing-workshop-tickets"
              },
              {
                name: "Kitchen Team",
                href: "/#team-tilt-portraits"
              },
              {
                name: "Reviews",
                href: "/#testimonial"
              },
              {
                name: "FAQ",
                href: "/#faq-slash-list"
              },
              {
                name: "Custom Order",
                href: "/#contact-reserve-form"
              }
            ]}
            primaryButton={{
              text: "Shop Catalog",
              href: "/shop"
            }}
            introDelay={0.2}
          />
        </header>

        <main className="flex-grow pt-[4rem]" data-button="pill" data-card="deep" data-pattern="none">
          <Outlet />
        </main>

        <CartDrawer />
        <CheckoutModal />

        <footer data-webild-section="Footer" data-section="footer">
          <FooterWordmarkMarquee
            wordmark="Fudge Factory"
            stickerText="Handcrafted Batch"
            newsletterTitle="Receive Special Batch Releases"
            emailLabel="Email Address*"
            emailPlaceholder=""
            submitText="Subscribe"
            imageSrc="https://img.b2bpic.net/free-photo/chocolate-candies-raspberry-white-plate-sackcloth_176420-7461.jpg"
            imageAlt="Chocolate candies and raspberry on white plate on sackcloth."
            caption="/Freshly churned gourmet fudge delivered to your door"
            columns={[
              {
                title: "Ordering & Trust",
                items: [
                  {
                    label: "Nationwide Insulated Shipping"
                  },
                  {
                    label: "Base44 & Stripe Test Checkout"
                  },
                  {
                    label: "100% Quality & Freshness Guarantee"
                  },
                  {
                    label: "",
                    href: ""
                  }
                ]
              },
              {
                title: "Explore Catalog",
                items: [
                  {
                    label: "Full Shop Catalog",
                    href: "/shop"
                  },
                  {
                    label: "Signature Flavors",
                    href: "/#product"
                  },
                  {
                    label: "Gift Boxes & Bundles",
                    href: "/#pricing-workshop-tickets"
                  },
                  {
                    label: "Our Team",
                    href: "/#team-tilt-portraits"
                  },
                  {
                    label: "Freshness & FAQ",
                    href: "/#faq-slash-list"
                  },
                  {
                    label: "Custom Orders",
                    href: "/#contact-reserve-form"
                  }
                ]
              },
              {
                title: "Customer Support",
                items: [
                  {
                    label: "Custom Event Orders",
                    href: "/#contact-reserve-form"
                  },
                  {
                    label: "Storage & Freshness FAQ",
                    href: "/#faq-slash-list"
                  },
                  {
                    label: "",
                    href: ""
                  }
                ]
              }
            ]}
          />
        </footer>
      </div>
    </CartProvider>
  );
}