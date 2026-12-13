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
          description="Three generations of handcrafted gourmet fudge, Dubai chocolate, and nostalgic sweets made fresh daily in copper kettles."
          imageSrc="https://img.b2bpic.net/free-photo/vertical-shot-delicious-waffles-with-chocolate-dip-white-table_181624-35642.jpg"
          imageAlt="Vertical shot of delicious Waffles with chocolate dip on a white table"
          leftLabel="/Family recipes since 2002"
          rightLabel="/Scroll down"
          marquee={[
            "Artisan fudge",
            "Single-origin cocoa",
            "French butter & gold"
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
              name: "Classic Sea Salt",
              price: "$18.00",
              imageSrc: "https://img.b2bpic.net/free-photo/macadamia-chocolate-cake_1339-7255.jpg",
              imageAlt: "Macadamia chocolate cake",
              href: "/product/caramel-brownie-fudge"
            },
            {
              name: "70% Dark Cocoa",
              price: "$20.00",
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-delicious-cake-christmas-party_23-2148343929.jpg",
              imageAlt: "Flat lay delicious cake for christmas party",
              href: "/product/dubai-chocolate-bar"
            },
            {
              name: "Salted Caramel",
              price: "$19.00",
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-jaggery-still-life-composition_23-2149161609.jpg",
              imageAlt: "Delicious jaggery still life composition",
              href: "/product/pecan-turtles"
            },
            {
              name: "Roasted Hazelnut",
              price: "$22.00",
              imageSrc: "https://img.b2bpic.net/free-photo/chocolate-cake-table_140725-4039.jpg",
              imageAlt: "chocolate cake on the table",
              href: "/product/reeses-peanut-butter-fudge"
            },
            {
              name: "Pistachio Fudge",
              price: "$21.00",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-delicious-dessert-arrangement_23-2149637367.jpg",
              imageAlt: "High angle delicious dessert arrangement",
              href: "/product/caramel-popcorn"
            },
            {
              name: "Mint Dark Cocoa",
              price: "$19.50",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-delicious-nougats-pink-background_23-2149637380.jpg",
              imageAlt: "Top view delicious nougats on pink background",
              href: "/product/buckeyes"
            },
            {
              name: "Espresso Infusion",
              price: "$20.50",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-cookies-square-plates-cup-coffee-yellow-surface_176474-584.jpg",
              imageAlt: "Top view cookies in square plates and cup of coffee on yellow surface",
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
              price: "$29.00",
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
              price: "$55.00",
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
              price: "$54.99",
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
          label="Our Story"
          title="Three Generations of Sweet Tradition"
          items={[
            {
              name: "Grandma Kaminecki",
              role: "Original Recipe Creator",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-holding-tray-with-dessert-medium-shot_23-2148972006.jpg",
              imageAlt: "Grandma holding tray with dessert"
            },
            {
              name: "Ben Kaminecki",
              role: "Second Generation Confectioner",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-male-chef-dressed-uniform_171337-5356.jpg",
              imageAlt: "Ben Kaminecki in chef uniform"
            },
            {
              name: "Master Fudge Maker",
              role: "Copper Kettle Master",
              imageSrc: "https://img.b2bpic.net/free-photo/hand-pouring-chocolate-topping-cake_23-2148485398.jpg",
              imageAlt: "Hand pouring melted chocolate"
            },
            {
              name: "Siesta Key Team",
              role: "Bradenton & Siesta Staff",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-female-baker-holding-baking-tray-with-muffins_23-2148027992.jpg",
              imageAlt: "Siesta Key candy shop team member"
            }
          ]}
          stickerText="crafted with love since 2002"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Reviews"
          title="Sweet Words from Our Guests"
          items={[
            {
              name: "Nathan Price",
              caption: "Siesta Key Store Visitor",
              quote: "The texture of their dark sea salt caramel fudge is unbelievable. Absolutely divine quality in every bite.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-orange-chocolate-black-speck-white-stand_140725-14058.jpg?_wi=2",
              imageAlt: "Happy customer enjoying gourmet fudge"
            },
            {
              name: "Lauren Kelly",
              caption: "Regular online box buyer",
              quote: "I was blown away by the freshness and richness of the Dubai Chocolate Bar. The pistachio cream is out of this world!",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-attractive-smiling-woman-retro-vintage-50-s-cafe-pink-color-sitting-table_285396-10506.jpg",
              imageAlt: "Stylish attractive smiling woman in retro vintage 50s cafe of pink color sitting at table"
            },
            {
              name: "Caleb Sullivan",
              caption: "Bradenton Beach Local",
              quote: "Best fudge on Anna Maria Island! Every time we visit Bridge St we grab a pound of chocolate peanut butter.",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-eating-lemon-tart-with-raspberry-sorbet-dessert-cafe_637285-8905.jpg",
              imageAlt: "Businessman eating lemon tart with raspberry sorbet for dessert in a cafe"
            }
          ]}
        />
      </div>

      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="Good to know"
          title="Frequently asked questions"
          description="Everything you need to know about our handcrafted batches, storage, shipping, and store locations."
          sticker="made fresh daily"
          items={[
            {
              title: "How should I store my fudge?",
              description: "Keep your fudge at room temperature in a cool, dry place. It stays smooth and velvety without refrigeration. Do not freeze or heat."
            },
            {
              title: "What are your store locations & phone numbers?",
              description: "Siesta Key, FL (5263 Ocean Blvd | ), Bradenton Beach, FL (117 Bridge St | ), and Hampton Beach, NH (203 Ocean Blvd | )."
            },
            {
              title: "Does your fudge contain allergens?",
              description: "All fudge contains dairy (real butter & milk). Tree nuts (pecans, walnuts, almonds, cashews, pistachios), peanuts, wheat, and soy are used in our kitchen."
            },
            {
              title: "How long does a box stay fresh?",
              description: "Because we use real dairy and zero artificial preservatives, our fudge is best enjoyed within three weeks of delivery."
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Visit Us & Custom Orders"
          title="Visit Our Stores or Request Custom Orders"
          description="Visit one of our beach-town candy shops or send an inquiry for custom wedding, event & corporate gift boxes."
          submitText="Send Inquiry"
          successText="Thank you, we will reply within 24 hours."
          sendingText="Sending..."
          errorText="Could not send, please try again."
          imageSrc="photo://cozy beachfront candy store and fudge shop"
          imageAlt="Delicious Fudge candy shop location"
          details={[
            "📍 Siesta Key, FL: 5263 Ocean Blvd, Sarasota, FL ) | ",
            "📍 Bradenton Beach, FL: 117 Bridge St, Bradenton Beach, FL ) | ",
            "📍 Hampton Beach, NH: 203 Ocean Blvd, Hampton Beach, NH ) | ",
            "✉️ hello@deliciousfudge.com"
          ]}
          stickerText="Made With Care"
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
