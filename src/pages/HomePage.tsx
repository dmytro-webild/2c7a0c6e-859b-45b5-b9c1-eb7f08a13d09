import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import ProductBestsellerTrack from "@/components/sections/product/ProductBestsellerTrack";
import PricingWorkshopTickets from "@/components/sections/pricing/PricingWorkshopTickets";
import TeamTiltPortraits from "@/components/sections/team/TeamTiltPortraits";
import TestimonialVideoCoverflow from "@/components/sections/testimonial/TestimonialVideoCoverflow";
import FaqSlashList from "@/components/sections/faq/FaqSlashList";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "https://deliciousfudge.com/cdn/shop/files/IMG_0594.jpg?v=1765047378&width=800",
          "https://deliciousfudge.com/cdn/shop/files/F9293627-364F-4C7A-8986-F900F37D2BD9.jpg?v=1765039312&width=800",
          "https://deliciousfudge.com/cdn/shop/files/DBC36F05-F86B-4FCC-A7E9-C8EA74990B0F.jpg?v=1765042714&width=800",
          "https://deliciousfudge.com/cdn/shop/files/71D37415-4F37-4075-85FF-375F70185EA6.jpg?v=1765042731&width=800",
          "https://deliciousfudge.com/cdn/shop/files/5CDA499E-BBBB-45C9-B7C7-C7A2A0F4A8B7.jpg?v=1768497480&width=800"
        ]}
        label="/Tempering rich chocolate"
        caption="/Slowly poured & set"
        liftAt={3.8}
        doneAt={5.0}
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Fudge Factory"
          description="Curated handcrafted gourmet fudge, Dubai chocolate, and artisan sweets delivered fresh to your door."
          imageSrc="https://img.b2bpic.net/free-photo/vertical-shot-delicious-waffles-with-chocolate-dip-white-table_181624-35642.jpg"
          imageAlt="Vertical shot of delicious Waffles with chocolate dip on a white table"
          leftLabel="/Curated Gourmet Confections"
          rightLabel="/Scroll down"
          marquee={[
            "Handcrafted Fudge",
            "Gourmet Confections",
            "Specialty Sweets"
          ]}
          introDelay={3.8}
          handoff
        />
      </div>

      <div id="product" data-webild-section="ProductBestsellerTrack" data-webild-section-id="ProductBestsellerTrack-1" data-section="product" data-scene>
        <ProductBestsellerTrack
          label="/Our Best Sellers"
          title="The corner that is always up to something in the most delicious way"
          items={[
            {
              name: "Caramel Brownie Fudge",
              price: "$24.00",
              imageSrc: "https://img.b2bpic.net/free-photo/macadamia-chocolate-cake_1339-7255.jpg",
              imageAlt: "Caramel Brownie Fudge 1 lb",
              href: "/product/caramel-brownie-fudge"
            },
            {
              name: "Dubai Chocolate Bar",
              price: "$17.99",
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-delicious-cake-christmas-party_23-2148343929.jpg",
              imageAlt: "Dubai Chocolate Bar",
              href: "/product/dubai-chocolate-bar"
            },
            {
              name: "Pecan Turtles",
              price: "$19.80",
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-jaggery-still-life-composition_23-2149161609.jpg",
              imageAlt: "Pecan Turtles",
              href: "/product/pecan-turtles"
            },
            {
              name: "Reese's Peanut Butter Fudge",
              price: "$24.00",
              imageSrc: "https://img.b2bpic.net/free-photo/chocolate-cake-table_140725-4039.jpg",
              imageAlt: "Reese's Peanut Butter Fudge 1 lb",
              href: "/product/reeses-peanut-butter-fudge"
            },
            {
              name: "Caramel Popcorn",
              price: "$14.39",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-delicious-dessert-arrangement_23-2149637367.jpg",
              imageAlt: "Caramel Popcorn",
              href: "/product/caramel-popcorn"
            },
            {
              name: "Buckeyes",
              price: "$10.20",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-delicious-nougats-pink-background_23-2149637380.jpg",
              imageAlt: "Buckeyes",
              href: "/product/buckeyes"
            },
            {
              name: "Almond Clusters",
              price: "$9.90",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-cookies-square-plates-cup-coffee-yellow-surface_176474-584.jpg",
              imageAlt: "Almond Clusters",
              href: "/product/almond-clusters"
            }
          ]}
          button={{
            text: "View food menu",
            href: "/shop"
          }}
        />
      </div>

      <div id="pricing-workshop-tickets" data-webild-section="PricingWorkshopTickets" data-webild-section-id="PricingWorkshopTickets-1" data-section="pricing-workshop-tickets">
        <PricingWorkshopTickets
          label="Gifting"
          title="Curated gift boxes"
          description="Handcrafted gourmet fudge packed in foil-stamped boxes with ribbon packaging."
          featuredTag="Most popular"
          items={[
            {
              label: "Sampler Box",
              name: "Fudge Sampler Box",
              price: "$28.80",
              period: "6 piece custom box",
              features: [
                "Choose 3 favorite flavors",
                "Foil-stamped gift ribbon",
                "Insulated freshness pouch"
              ],
              cta: {
                text: "View gift boxes",
                href: "/shop"
              }
            },
            {
              label: "Selection Box",
              name: "Grand Selection Box",
              price: "$66.00",
              period: "12 piece assortment",
              features: [
                "Full seasonal fudge range",
                "Includes Pecan Turtles & Buckeyes",
                "Priority express packing"
              ],
              cta: {
                text: "View gift boxes",
                href: "/shop"
              },
              featured: true
            },
            {
              label: "Dubai Special",
              name: "Dubai Pistachio Trio",
              price: "$65.96",
              period: "Viral Dubai Collection",
              features: [
                "Standard + Labubu + Mega Bar",
                "Toasted kataifi & pistachio cream",
                "Custom gift box packaging"
              ],
              cta: {
                text: "View gift boxes",
                href: "/shop"
              }
            }
          ]}
        />
      </div>

      <div id="team-tilt-portraits" data-webild-section="TeamTiltPortraits" data-webild-section-id="TeamTiltPortraits-1" data-section="team-tilt-portraits">
        <TeamTiltPortraits
          label="Our Specialists"
          title="Curators of Gourmet Confections"
          items={[
            {
              name: "Confection Curation Team",
              role: "Catalog & Quality Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-holding-tray-with-dessert-medium-shot_23-2148972006.jpg",
              imageAlt: "Curator holding tray with artisan confections"
            },
            {
              name: "Specialty Chocolatier",
              role: "Dubai Chocolate & Truffle Curator",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-male-chef-dressed-uniform_171337-5356.jpg",
              imageAlt: "Specialty chocolatier in uniform"
            },
            {
              name: "Master Confection Curator",
              role: "Artisan Fudge & Brittle Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/hand-pouring-chocolate-topping-cake_23-2148485398.jpg",
              imageAlt: "Hand pouring artisan melted chocolate"
            },
            {
              name: "Customer & Fulfillment Team",
              role: "Insulated Express Shipping Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-female-baker-holding-baking-tray-with-muffins_23-2148027992.jpg",
              imageAlt: "Fudge Factory fulfillment team member"
            }
          ]}
          stickerText="delivered fresh to your door"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Reviews"
          title="Sweet Words from Our Customers"
          items={[
            {
              name: "Nathan Price",
              caption: "Verified Online Customer",
              quote: "The texture of their dark sea salt caramel fudge is unbelievable. Absolutely divine quality in every bite.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-orange-chocolate-black-speck-white-stand_140725-14058.jpg?_wi=2",
              imageAlt: "Happy customer enjoying gourmet fudge"
            },
            {
              name: "Lauren Kelly",
              caption: "Regular Gift Box Buyer",
              quote: "I was blown away by the freshness and richness of the Dubai Chocolate Bar. The pistachio cream is out of this world!",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-attractive-smiling-woman-retro-vintage-50-s-cafe-pink-color-sitting-table_285396-10506.jpg",
              imageAlt: "Stylish attractive smiling woman enjoying sweets"
            },
            {
              name: "Caleb Sullivan",
              caption: "Gourmet Fudge Enthusiast",
              quote: "Best fudge ordering experience online! Arrived perfectly insulated and super fresh. A pound of chocolate peanut butter is a must.",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-eating-lemon-tart-with-raspberry-sorbet-dessert-cafe_637285-8905.jpg",
              imageAlt: "Customer enjoying dessert"
            }
          ]}
        />
      </div>

      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="Good to know"
          title="Frequently asked questions"
          description="Everything you need to know about our catalog, storage, insulated shipping, and Base44 checkout."
          sticker="freshly delivered"
          items={[
            {
              title: "How should I store my fudge?",
              description: "Keep your fudge at room temperature in a cool, dry place. It stays smooth and velvety without refrigeration. Do not freeze or heat."
            },
            {
              title: "How does online ordering & shipping work?",
              description: "All orders are packed in insulated packaging and shipped express nationwide so your gourmet treats arrive fresh and intact."
            },
            {
              title: "Does your fudge contain allergens?",
              description: "All fudge contains dairy (real butter & milk). Tree nuts (pecans, walnuts, almonds, cashews, pistachios), peanuts, wheat, and soy are present in processing facilities."
            },
            {
              title: "How long does a box stay fresh?",
              description: "Because our confections use real dairy and zero artificial preservatives, our fudge is best enjoyed within three weeks of delivery."
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Get In Touch"
          title="Contact Us & Custom Gift Inquiries"
          description="Send an inquiry for custom event gift boxes, corporate gifting, or catalog inquiries."
          submitText="Send Inquiry"
          successText="Thank you, we will reply within 24 hours."
          sendingText="Sending..."
          errorText="Could not send, please try again."
          imageSrc="https://img.b2bpic.net/free-photo/delicious-nougats-assortment-platter_23-2149617413.jpg"
          imageAlt="Delicious nougats assortment on platter"
          details={[
            "📦 Express Insulated Nationwide Shipping",
            "💳 Base44 & Stripe Secure Checkout",
            ""
          ]}
          stickerText="Handcrafted Care"
          labels={{
            name: "Name",
            email: "Email",
            date: "Event Date",
            guests: "Estimated Boxes",
            note: "Custom Details"
          }}
        />
      </div>
    </>
  );
}
