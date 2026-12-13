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
                }
              ]
            },
            {
              title: "Call Us",
              items: [
                {
                  label: "Siesta Key: ",
                  href: ""
                },
                {
                  label: "Bradenton: ",
                  href: ""
                },
                {
                  label: "Hampton: ",
                  href: ""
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
              title: "Help & Custom",
              items: [
                {
                  label: "hello@deliciousfudge.com",
                  href: "mailto:hello@deliciousfudge.com"
                },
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
