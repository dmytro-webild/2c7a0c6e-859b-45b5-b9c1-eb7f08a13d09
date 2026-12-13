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
          "https://img.b2bpic.net/free-photo/high-angle-delicious-sweets-arrangement_23-2149192038.jpg",
          "https://img.b2bpic.net/free-photo/delicious-caramel-peanut-cake-with-peanuts-caramel-candies-top-view_114579-9704.jpg",
          "https://img.b2bpic.net/free-photo/sugar-sprinkle-chocolate-waffle-board-blue-table_114579-90296.jpg",
          "https://img.b2bpic.net/free-photo/chocolate-truffle-cocoa-powder_23-2148173355.jpg",
          "https://img.b2bpic.net/free-photo/top-view-delicious-sweet-bread-concept_23-2148695037.jpg"
        ]}
        label="/Tempering rich chocolate"
        caption="/Slowly poured & set"
        liftAt={3.8}
        doneAt={5.0}
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Delicious Fudge"
          description="Slow-churned artisan fudge crafted daily with single-origin cocoa, French butter, and gold leaf."
          imageSrc="https://img.b2bpic.net/free-photo/chocolate-coated-waffle-plate-blue-table_114579-90365.jpg"
          imageAlt="Chocolate coated waffle on a plate , on the blue table."
          leftLabel="/Siesta Key • Bradenton • Hampton"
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
          label="/Our Flavors"
          title="Made for slow savoring"
          items={[
            {
              name: "Classic Sea Salt",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/christmas-brownie-black-background_123827-34963.jpg",
              imageAlt: "Christmas brownie on black background"
            },
            {
              name: "70% Dark Cocoa",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/sweet-jaggery-dessert-arrangement_23-2149335554.jpg",
              imageAlt: "Sweet jaggery dessert arrangement"
            },
            {
              name: "Salted Caramel",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/chocolate-brownies-cake_74190-7705.jpg",
              imageAlt: "Chocolate brownies cake"
            },
            {
              name: "Roasted Hazelnut",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-nougats-arrangement_23-2149617431.jpg",
              imageAlt: "Delicious nougats arrangement"
            },
            {
              name: "Pistachio Fudge",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-nougats-pistachio-high-angle_23-2149646326.jpg",
              imageAlt: "Delicious nougats and pistachio high angle"
            },
            {
              name: "Mint Dark Cocoa",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/green-plate-full-chocolate-waffles_114579-82490.jpg",
              imageAlt: "A green plate full of chocolate waffles ."
            },
            {
              name: "Espresso Infusion",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-delicious-alfajores-cookies_23-2148751729.jpg",
              imageAlt: "Top view of delicious alfajores cookies"
            }
          ]}
          button={{
            text: "View gift boxes",
            href: "#pricing-workshop-tickets"
          }}
        />
      </div>

      <div id="pricing-workshop-tickets" data-webild-section="PricingWorkshopTickets" data-webild-section-id="PricingWorkshopTickets-1" data-section="pricing-workshop-tickets">
        <PricingWorkshopTickets
          label="Gifting"
          title="Curated gift boxes"
          description="Handcrafted gourmet fudge packed in foil-stamped boxes with custom wax seals."
          featuredTag="Most popular"
          items={[
            {
              label: "Sampler",
              name: "Fudge Sampler",
              price: "$29",
              period: "6 piece box",
              features: [
                "Choose 3 flavors",
                "Ribbon packaging",
                "Handwritten card"
              ],
              cta: {
                text: "Order sampler",
                href: "#contact-reserve-form"
              }
            },
            {
              label: "Selection",
              name: "Selection Box",
              price: "$55",
              period: "12 piece box",
              features: [
                "Full seasonal range",
                "Gold foil box",
                "Priority packing"
              ],
              cta: {
                text: "Order 12 box",
                href: "#contact-reserve-form"
              },
              featured: true
            },
            {
              label: "The Grand",
              name: "The Grand Box",
              price: "$89",
              period: "24 piece box",
              features: [
                "Complete catalog",
                "Wooden hamper",
                "Custom wax seal"
              ],
              cta: {
                text: "Order 24 box",
                href: "#contact-reserve-form"
              }
            }
          ]}
        />
      </div>

      <div id="team-tilt-portraits" data-webild-section="TeamTiltPortraits" data-webild-section-id="TeamTiltPortraits-1" data-section="team-tilt-portraits">
        <TeamTiltPortraits
          label="Meet Us"
          title="The kitchen team"
          items={[
            {
              name: "Hannah Turner",
              role: "Founder & Master Baker",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-holding-tray-with-dessert-medium-shot_23-2148972006.jpg",
              imageAlt: "Woman holding tray with dessert medium shot"
            },
            {
              name: "Luke Carter",
              role: "Head of Sourcing",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-male-chef-dressed-uniform_171337-5356.jpg",
              imageAlt: "Portrait of a happy male chef dressed in uniform"
            },
            {
              name: "Jessica Hughes",
              role: "Recipe Developer",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-preparing-dessert-close-up_23-2148972043.jpg",
              imageAlt: "Woman preparing dessert close up"
            },
            {
              name: "Caleb Sullivan",
              role: "Artisan Fudge Maker",
              imageSrc: "https://img.b2bpic.net/free-photo/hand-pouring-chocolate-topping-cake_23-2148485398.jpg",
              imageAlt: "Hand pouring chocolate topping on cake"
            },
            {
              name: "Lauren Kelly",
              role: "Batch Quality Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-female-baker-holding-baking-tray-with-muffins_23-2148027992.jpg",
              imageAlt: "Portrait of a female baker holding baking tray with muffins"
            },
            {
              name: "Nathan Price",
              role: "Packaging Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/middle-aged-male-cook-chef-uniform-holding-heart-shape-box-put-his-hand-hip-isolated-pink-wall_141793-36560.jpg",
              imageAlt: "middle-aged male cook in chef uniform holding heart shape box put his hand on hip on isolated pink wall"
            },
            {
              name: "Oliver Reed",
              role: "Confectionery Chef",
              imageSrc: "https://img.b2bpic.net/free-photo/man-chef-cooking-asian-chicken-cafe-kitchen_1303-32155.jpg",
              imageAlt: "Man chef cooking asian chicken at a cafe kitchen"
            },
            {
              name: "Chloe Bennett",
              role: "Finishing Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-orange-chocolate-black-speck-white-stand_140725-14058.jpg?_wi=1",
              imageAlt: "female baker smiling in kitchen apron"
            }
          ]}
          stickerText="crafted by hand"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Reviews"
          title="Sweet Words from Fans"
          items={[
            {
              name: "Nathan Price",
              caption: "Gourmet chocolate enthusiast",
              quote: "The texture of their salted caramel fudge is unbelievable. Absolutely divine quality in every bite.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-orange-chocolate-black-speck-white-stand_140725-14058.jpg?_wi=2",
              imageAlt: "happy man enjoying gourmet chocolate fudge"
            },
            {
              name: "Lauren Kelly",
              caption: "Regular gift box buyer",
              quote: "I was blown away by the richness and finest Belgian chocolate. The packaging makes it an ideal present.",
              imageSrc: "photo://woman enjoying dessert at cute candy shop",
              imageAlt: "Lauren Kelly with fudge gift box"
            },
            {
              name: "Caleb Sullivan",
              caption: "Corporate gift client",
              quote: "The perfect team gift. Everyone in our office loved every slice of the signature fudge box.",
              imageSrc: "photo://man holding gourmet food gift box",
              imageAlt: "Caleb Sullivan holding fudge box"
            },
            {
              name: "Jessica Hughes",
              caption: "Artisan confectionery fan",
              quote: "A masterclass in handcrafted fudge making. Silky smooth texture and incredible depth of flavor.",
              imageSrc: "photo://woman smiling with artisanal chocolate treat",
              imageAlt: "Jessica Hughes enjoying fudge treat"
            },
            {
              name: "Luke Carter",
              caption: "Florida local customer",
              quote: "Their dark chocolate pecan fudge is worth every single penny and then some. Simply unmatched.",
              imageSrc: "photo://man smiling at seaside store",
              imageAlt: "Luke Carter Florida local customer"
            }
          ]}
        />
      </div>

      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="Good to know"
          title="Good to know about our fudge"
          description="Answers to practical questions about our artisan batches, real ingredients, and delivery freshness."
          sticker="made with care"
          items={[
            {
              title: "How should I store my fudge?",
              description: "Keep it in a cool place away from direct heat. It stays soft and velvety at ambient room temperature."
            },
            {
              title: "Does the fudge contain allergens?",
              description: "We use real butter and milk in all pieces. Tree nuts and soy are used in our kitchen on shared equipment."
            },
            {
              title: "Can I request custom selections for events?",
              description: "Yes, we prepare custom assortment boxes and branded sleeves for weddings and corporate gatherings."
            },
            {
              title: "How long does a box stay fresh?",
              description: "Because we use real dairy and no chemical preservatives, our fudge is best enjoyed within three weeks of delivery."
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Visit Us & Custom Orders"
          title="Visit Our Stores or Contact Us"
          description="Visit one of our beach-town candy shops or send an inquiry for custom wedding & event orders."
          submitText="Send Inquiry"
          successText="Thank you, we will reply within 24 hours."
          sendingText="Sending..."
          errorText="Could not send, please try again."
          imageSrc="photo://cozy beachfront candy store and fudge shop"
          imageAlt="Delicious Fudge candy shop location"
          details={[
            "📍 Siesta Key, FL: 5263 Ocean Blvd, Sarasota, FL 34242 | ",
            "📍 Bradenton Beach, FL: 117 Bridge St, Bradenton Beach, FL 34217 | ",
            "📍 Hampton Beach, NH: 203 Ocean Blvd, Hampton Beach, NH 03842 | ",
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
