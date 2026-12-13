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
          "https://img.b2bpic.net/free-photo/sweet-jaggery-dessert-arrangement_23-2149335559.jpg",
          "https://img.b2bpic.net/free-photo/top-view-orange-chocolate-black-speck-white-stand_140725-14058.jpg",
          "https://img.b2bpic.net/free-photo/top-view-chocolate-bars-with-nuts-berries_23-2148019505.jpg",
          "https://img.b2bpic.net/free-photo/top-view-box-sweet-baked-with-rowan-spruce-leaves-table_176474-3297.jpg",
          "https://img.b2bpic.net/free-photo/front-view-delicious-chocolate-concept_23-2148549985.jpg"
        ]}
        label="/Tempering rich chocolate"
        caption="/Slowly poured & set"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Delicious Fudge"
          description="Slow-churned artisan fudge crafted daily with single-origin cocoa, French butter, and gold leaf."
          imageSrc="https://img.b2bpic.net/free-photo/top-view-orange-chocolate-black-speck-white-stand_140725-14058.jpg"
          imageAlt="geometric chocolate bars on marble"
          leftLabel="/Siesta Key • Bradenton • Hampton"
          rightLabel="/Scroll down"
          marquee={[
            "Artisan fudge",
            "Single-origin cocoa",
            "French butter & gold"
          ]}
          introDelay={3}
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
              imageSrc: "https://img.b2bpic.net/free-photo/chocolate-bars-with-coffee-beans_23-2148019584.jpg",
              imageAlt: "Chocolate bars with coffee beans"
            },
            {
              name: "70% Dark Cocoa",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/rolled-up-card-paper-with-two-chocolate-bars-against-white-backdrop_23-2147906656.jpg",
              imageAlt: "Rolled up card paper with two chocolate bars against white backdrop"
            },
            {
              name: "Salted Caramel",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-delicious-chocolate-balls-cakes-with-cookies-light-white-surface_140725-90260.jpg",
              imageAlt: "Top view of delicious chocolate balls cakes with cookies on a light white surface"
            },
            {
              name: "Roasted Hazelnut",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-delicious-chocolate-arrangement-dark-background_23-2148549297.jpg",
              imageAlt: "Top view delicious chocolate arrangement on dark background"
            },
            {
              name: "Pistachio Fudge",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-delicious-nougats-pistachio_23-2149646331.jpg",
              imageAlt: "Top view delicious nougats and pistachio"
            },
            {
              name: "Mint Dark Cocoa",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-shot-sliced-delicious-nut-cakes-with-chocolate-glaze_181624-22104.jpg",
              imageAlt: "High angle shot of sliced delicious nut cakes with chocolate glaze"
            },
            {
              name: "Espresso Infusion",
              price: "$29",
              imageSrc: "https://img.b2bpic.net/free-photo/chocolate-pie-with-cinnamon-tray_23-2147957899.jpg",
              imageAlt: "Chocolate pie with cinnamon in tray "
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
              imageSrc: "https://img.b2bpic.net/free-photo/cheerful-girl-with-colorful-hair-black-apron-white-t-shirt-working-with-clay-happily-looking-aside-modern-pottery-studio_574295-1023.jpg",
              imageAlt: "Cheerful girl with colorful hair in black apron and white T-shirt working with clay happily looking aside at modern pottery studio"
            },
            {
              name: "Luke Carter",
              role: "Head of Sourcing",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-baker-placing-baked-buns-shelf_1170-2289.jpg",
              imageAlt: "Smiling baker placing baked buns in shelf"
            },
            {
              name: "Jessica Hughes",
              role: "Recipe Developer",
              imageSrc: "https://img.b2bpic.net/free-photo/decoration-finished-dessert-concept-homemade-pastry-cooking-cakes_1157-44236.jpg",
              imageAlt: "Decoration of the finished dessert. The concept of homemade pastry, cooking cakes."
            },
            {
              name: "Caleb Sullivan",
              role: "Artisan Fudge Maker",
              imageSrc: "https://img.b2bpic.net/free-photo/crop-woman-pouring-chocolate-sauce-into-eggs_23-2147758362.jpg",
              imageAlt: "Crop woman pouring chocolate sauce into eggs"
            },
            {
              name: "Lauren Kelly",
              role: "Batch Quality Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-happily-with-friendly-offering-showing-concept_1194-406833.jpg",
              imageAlt: "Smiling happily with friendly and offering and showing a concept"
            },
            {
              name: "Nathan Price",
              role: "Packaging Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-young-male-cook-wearing-chef-uniform-holding-points-cake-plate-with-copy-space_141793-37986.jpg",
              imageAlt: "Smiling young male cook wearing chef uniform holding and points cake on plate with copy space"
            },
            {
              name: "Oliver Reed",
              role: "Confectionery Chef",
              imageSrc: "https://img.b2bpic.net/free-photo/chef-white-clothes-prepares-chocolate-cake-lady-is-preparing-dessert-woman-bakes-cake_1157-42180.jpg",
              imageAlt: "Chef in white clothes prepares a chocolate cake. Lady is preparing dessert. Woman bakes a cake."
            },
            {
              name: "Chloe Bennett",
              role: "Finishing Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-attractive-young-girl-kneading-dough-making-bread-pizza-looks-smiling-directly-camera_176532-9153.jpg",
              imageAlt: "Close up portrait of attractive young girl kneading dough, making bread or pizza, looks smiling directly at camera"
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
              imageSrc: "https://img.b2bpic.net/free-photo/celebration-party-holidays-concept-portrait-boyfriend-cant-resist-temptation-eat-last-piec_1258-112174.jpg",
              imageAlt: "Celebration party and holidays concept portrait of boyfriend cant resist temptation to eat last piec"
            },
            {
              name: "Lauren Kelly",
              caption: "Regular gift box buyer",
              quote: "I was blown away by the richness and finest Belgian chocolate. The packaging makes it an ideal present.",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-traveling-woman-france-eating-croissans-with-coffee-sits-by-table-pink_273443-1941.jpg",
              imageAlt: "Happy traveling woman in France eating croissans with coffee, sits by the table on pink."
            },
            {
              name: "Caleb Sullivan",
              caption: "Corporate gift client",
              quote: "The perfect team gift. Everyone in our office loved every slice of the signature fudge box.",
              imageSrc: "https://img.b2bpic.net/free-photo/baker-wearing-apron-kneading-dough-kitchen-counter-standing-against-brick-wall_23-2147883578.jpg",
              imageAlt: "Baker wearing apron kneading dough on kitchen counter standing against brick wall"
            },
            {
              name: "Jessica Hughes",
              caption: "Artisan confectionery fan",
              quote: "A masterclass in handcrafted fudge making. Silky smooth texture and incredible depth of flavor.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-holding-two-heart-shaped-biscuits_329181-6197.jpg",
              imageAlt: "Woman holding two heart-shaped biscuits"
            },
            {
              name: "Luke Carter",
              caption: "Florida local customer",
              quote: "Their dark chocolate pecan fudge is worth every single penny and then some. Simply unmatched.",
              imageSrc: "https://img.b2bpic.net/free-photo/food-lover-taking-photo-muffin_23-2149277995.jpg",
              imageAlt: "Food lover taking photo of a muffin"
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
          details={[
            "📍 Siesta Key, FL: 5263 Ocean Blvd, Sarasota, FL 34242 | ",
            "📍 Bradenton Beach, FL: 117 Bridge St, Bradenton Beach, FL 34217 | ",
            "📍 Hampton Beach, NH: 203 Ocean Blvd, Hampton Beach, NH 03842 | ",
            "✉️ hello@deliciousfudge.com"
          ]}
          imageAlt="Confectioner slicing handcrafted gourmet fudge"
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
