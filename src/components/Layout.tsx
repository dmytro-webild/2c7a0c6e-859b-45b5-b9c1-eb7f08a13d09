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
            brand="Crumb & Butter"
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
              text: "Reserve table",
              href: "/#contact-reserve-form"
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
            wordmark="Crumb & Butter"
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
                title: "Locations",
                items: [
                  {
                    label: "Siesta Key: 5263 Ocean Blvd, FL"
                  },
                  {
                    label: "Bradenton Beach: 117 Bridge St, FL"
                  },
                  {
                    label: "Hampton Beach: 203 Ocean Blvd, NH"
                  },
                  {
                    label: "Call Us"
                  }
                ]
              },
              {
                title: "Explore",
                items: [
                  {
                    label: "Signature Flavors",
                    href: "/#product"
                  },
                  {
                    label: "The Kitchen Team",
                    href: "/#team-tilt-portraits"
                  },
                  {
                    label: "Help & Custom",
                    href: "/#contact-reserve-form"
                  },
                  {
                    label: "Storage & FAQ",
                    href: "/#faq-slash-list"
                  },
                  {
                    label: "Custom Orders",
                    href: "/#contact-reserve-form"
                  },
                  {
                    label: "Shop Catalog",
                    href: "/shop"
                  }
                ]
              },
              {
                title: "Socials",
                items: [
                  {
                    label: "TikTok @amifudgefactory",
                    href: "https://tiktok.com/@amifudgefactory"
                  },
                  {
                    label: "Instagram @siestakeyfudgefactory",
                    href: "https://instagram.com/siestakeyfudgefactory"
                  },
                  {
                    label: "Facebook: Siesta Key Fudge",
                    href: "https://facebook.com"
                  }
                ]
              },
              {
                title: "Customer Support",
                items: [
                  {
                    label: "",
                    href: ""
                  },
                  {
                    label: "Freshness & Storage FAQ",
                    href: "/#faq-slash-list"
                  },
                  {
                    label: "Custom Wedding & Event Orders",
                    href: "/#contact-reserve-form"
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