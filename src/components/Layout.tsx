import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="deep" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="Delicious Fudge"
          navItems={[
            {
              name: "Flavors",
              href: "#product"
            },
            {
              name: "Gift Boxes",
              href: "#pricing-workshop-tickets"
            },
            {
              name: "Kitchen Team",
              href: "#team-tilt-portraits"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq-slash-list"
            }
          ]}
          primaryButton={{
            text: "Custom Order",
            href: "#contact-reserve-form"
          }}
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="deep" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="Delicious Fudge"
          stickerText="Handcrafted Batch"
          newsletterTitle="Receive Special Batch Releases"
          emailLabel="Email Address*"
          emailPlaceholder="hello@deliciousfudge.com"
          submitText="Subscribe"
          imageSrc="https://img.b2bpic.net/free-photo/top-view-box-sweet-baked-with-rowan-spruce-leaves-table_176474-3297.jpg"
          imageAlt="Box of handcrafted gourmet fudge pieces"
          caption="/Freshly churned gourmet fudge delivered to your door"
          columns={[
            {
              title: "Visit Us",
              items: [
                {
                  label: "14 Market Place, London W1W 8DJ"
                },
                {
                  label: "Directions",
                  href: "#contact-reserve-form"
                }
              ]
            },
            {
              title: "Hours",
              items: [
                {
                  label: "Mon-Fri 09:00-17:00"
                },
                {
                  label: "Fresh batches poured daily"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "+44 20 7946 0912",
                  href: "tel:+442079460912"
                },
                {
                  label: "hello@deliciousfudge.com",
                  href: "mailto:hello@deliciousfudge.com"
                }
              ]
            },
            {
              title: "Explore",
              items: [
                {
                  label: "Signature Flavors",
                  href: "#product"
                },
                {
                  label: "Gift Boxes",
                  href: "#pricing-workshop-tickets"
                },
                {
                  label: "The Kitchen Team",
                  href: "#team-tilt-portraits"
                }
              ]
            },
            {
              title: "Help",
              items: [
                {
                  label: "Storage & FAQ",
                  href: "#faq-slash-list"
                },
                {
                  label: "Custom Orders",
                  href: "#contact-reserve-form"
                }
              ]
            }
          ]}
          copyright="© 2026 Delicious Fudge. All rights reserved."
          credit="Artisan Indulgence"
          successText="You are on the list for new release notifications"
          sendingText="Sending..."
          errorText="Not sent, please try again"
          ariaLabel="Footer"
        />
      </footer>
    </div>
  );
}
