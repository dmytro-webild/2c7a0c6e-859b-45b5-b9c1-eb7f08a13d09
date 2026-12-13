export interface ProductVariant {
  id?: string;
  name: string;
  supplierPrice?: number;
  price: number;
  externalCheckoutUrl?: string;
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  supplierPrice: number;
  price: number;
  priceFormatted: string;
  category: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
  details: string;
  ingredients: string;
  allergens: string;
  inStock: boolean;
  availability: string;
  externalUrl?: string;
  externalCheckoutUrl?: string;
  options?: ProductOption[];
  variants?: ProductVariant[];
}

export const CATEGORIES = [
  "All",
  "Fudge",
  "Dubai Chocolate",
  "Turtles",
  "Caramel Popcorn",
  "Homemade Chocolates",
  "Brittles & Toffee",
  "Nut Clusters"
] as const;

export const PRODUCTS: Product[] = [
  // --- FUDGE (16 Products) ---
  {
    id: "fudge-1",
    slug: "caramel-brownie-fudge",
    title: "Caramel Brownie Fudge 1 lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://img.b2bpic.net/free-photo/view-vegan-baked-products-arrangement_23-2150251775.jpg",
    imageAlt: "Above view vegan baked products arrangement",
    description: "Layers of chewy brownie flavor and ribbons of caramel create a decadent chocolate-lover's dream.",
    details: "Handcrafted in small copper kettle batches daily. Each 1 lb slab is poured and cut by hand using classic family recipes.",
    ingredients: "Sugar, butter, milk, cocoa powder, chocolate liquor, corn syrup, vanilla extract, brownie bits, caramel swirl.",
    allergens: "Contains Milk, Dairy, Wheat (gluten). Produced in a facility that processes peanuts, tree nuts, and soy.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-2",
    slug: "chocolate-peanut-butter-fudge",
    title: "Chocolate Peanut Butter Fudge 1lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://img.b2bpic.net/free-photo/delicious-nougats-plate-high-angle_23-2149646358.jpg",
    imageAlt: "Delicious nougats on plate high angle",
    description: "Smooth chocolate fudge paired with creamy peanut butter in perfect harmony.",
    details: "Grandma's original 1950s recipe combining roasted peanut butter paste with rich chocolate fudge.",
    ingredients: "Sugar, butter, milk, peanut butter (roasted peanuts, salt), cocoa powder, vanilla extract.",
    allergens: "Contains Peanuts, Milk, Dairy. Produced on shared equipment with tree nuts and soy.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-3",
    slug: "chocolate-turtle-fudge",
    title: "Chocolate Turtle Fudge 1lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-creative-assortment-delicious-chocolate-products_23-2148549387.jpg",
    imageAlt: "Flat lay creative assortment of delicious chocolate products",
    description: "Decadent chocolate fudge topped with buttery caramel and crisp Georgia pecans.",
    details: "Rich chocolate fudge layered with gooey copper-kettle caramel and roasted pecans.",
    ingredients: "Sugar, butter, milk, pecans, cocoa powder, corn syrup, cream, salt, vanilla.",
    allergens: "Contains Pecans (Tree Nuts), Milk, Dairy. Produced on shared equipment with peanuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-4",
    slug: "dark-sea-salt-caramel-fudge",
    title: "Dark Sea Salt Caramel Fudge 1 lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://img.b2bpic.net/free-photo/sweet-jaggery-dessert-arrangement_23-2149335569.jpg",
    imageAlt: "Sweet jaggery dessert arrangement",
    description: "Deep dark chocolate fudge layered with gooey caramel and sprinkled with sea salt flakes.",
    details: "70% cocoa dark chocolate fudge offset by rich buttery caramel and coarse Mediterranean sea salt.",
    ingredients: "Dark chocolate (cocoa mass, sugar, cocoa butter), butter, milk, caramel, coarse sea salt.",
    allergens: "Contains Milk, Dairy. Produced in a facility handling peanuts, tree nuts, wheat, and soy.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-5",
    slug: "fudge-custom-slice",
    title: "Custom Fudge Selection (1 lb)",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://img.b2bpic.net/free-photo/chocolate-waffle-clay-plate-marble_114579-70911.jpg",
    imageAlt: "Chocolate waffle on a clay plate on marble.",
    description: "Assorted artisanal handmade fudge pieces by the pound. Select your favorite flavor combination!",
    details: "Mix and match any of our daily fresh-made kettle fudge flavors into your own customized gift box.",
    ingredients: "Real butter, heavy cream, cane sugar, pure cocoa, vanilla, natural flavorings.",
    allergens: "Contains Milk, Dairy. May contain Peanuts, Tree Nuts, Wheat, Soy depending on flavor selections.",
    inStock: true,
    availability: "In Stock - Custom Packed",
    options: [
      { name: "Primary Flavor", values: ["Milk Chocolate", "Peanut Butter", "Vanilla", "Oreo", "Dark Sea Salt Caramel"] },
      { name: "Size", values: ["1 lb", "1/2 lb", "1/4 lb"] }
    ],
    variants: [
      { id: "fudge-5-1lb", name: "1 lb", supplierPrice: 20.00, price: 24.00 },
      { id: "fudge-5-half-lb", name: "1/2 lb", supplierPrice: 11.00, price: 13.20 },
      { id: "fudge-5-quarter-lb", name: "1/4 lb", supplierPrice: 6.50, price: 7.80 }
    ]
  },
  {
    id: "fudge-6",
    slug: "maple-walnut-fudge",
    title: "Maple Walnut Fudge 1lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://img.b2bpic.net/free-photo/still-life-delicious-marzipan-dessert_23-2149715458.jpg",
    imageAlt: "Still life of delicious marzipan dessert",
    description: "Sweet pure maple fudge loaded with crunchy English walnut halves.",
    details: "Authentic New England maple flavor paired with fresh, crisp walnut pieces in a velvety cream base.",
    ingredients: "Sugar, butter, milk, walnuts, maple syrup, natural maple extract, salt.",
    allergens: "Contains Walnuts (Tree Nuts), Milk, Dairy. Processed on shared equipment with peanuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-7",
    slug: "milk-chocolate-fudge",
    title: "Milk Chocolate Fudge 1lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-various-types-soaps_23-2148287742.jpg",
    imageAlt: "Close-up various types of soaps",
    description: "Smooth, creamy classic milk chocolate fudge made with real butter and fresh farm cream.",
    details: "Our iconic flagship flavor. Melt-in-your-mouth texture cooked to perfection in copper kettles.",
    ingredients: "Cane sugar, fresh butter, milk, cocoa, chocolate liquor, vanilla bean extract.",
    allergens: "Contains Milk, Dairy. Produced in a facility handling peanuts, tree nuts, soy.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-8",
    slug: "milk-chocolate-sea-salt-caramel-fudge",
    title: "Milk Chocolate Sea Salt Caramel 1 lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://img.b2bpic.net/free-photo/brownies-coated-with-chocolate-cocoa-powder_23-2148180823.jpg",
    imageAlt: "Brownies coated with chocolate and cocoa powder",
    description: "Rich milk chocolate fudge swirled with golden caramel and sea salt flakes.",
    details: "Silky milk chocolate meets rich caramel ribbons finished with a pinch of gourmet sea salt.",
    ingredients: "Sugar, butter, milk, milk chocolate, corn syrup, cream, sea salt, vanilla.",
    allergens: "Contains Milk, Dairy. Produced on shared equipment with nuts and soy.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-9",
    slug: "milk-chocolate-walnut-fudge",
    title: "Milk Chocolate Walnut Fudge 1lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://img.b2bpic.net/free-photo/homemade-chocolate-brownies-plate-marble-table_114579-45259.jpg",
    imageAlt: "Homemade chocolate brownies on a plate , on the marble table.",
    description: "Creamy milk chocolate fudge studded with fresh crunchy walnut pieces.",
    details: "Rich milk chocolate fudge loaded with top-quality English walnuts for a delightful crunchy contrast.",
    ingredients: "Sugar, butter, milk, walnuts, cocoa, vanilla extract, salt.",
    allergens: "Contains Walnuts (Tree Nuts), Milk, Dairy. Produced on shared equipment with peanuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-10",
    slug: "oreo-fudge",
    title: "Oreo Fudge 1lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://img.b2bpic.net/free-photo/chocolate-cake-bites-with-chocolate-sauce-with-fruits-berries_114579-44552.jpg",
    imageAlt: "Chocolate cake bites with chocolate sauce and with fruits,berries.",
    description: "White chocolate cream fudge packed with crunchy Oreo cookie pieces.",
    details: "Creamy sweet white vanilla fudge loaded inside and out with real crushed Oreo chocolate cookies.",
    ingredients: "Sugar, butter, milk, white chocolate, Oreo cookies (unbleached enriched flour, sugar, palm oil, cocoa, high fructose corn syrup, leavening, soy lecithin, chocolate, vanillin).",
    allergens: "Contains Milk, Wheat (Gluten), Soy. Produced in a facility processing nuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-11",
    slug: "peanut-butter-fudge",
    title: "Peanut Butter Fudge 1 lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/E19C9ECE-9081-4E6F-8A72-8E802E0ED96B.jpg?v=1765041274&width=800",
    imageAlt: "Creamy Peanut Butter Fudge slab",
    description: "Melt-in-your-mouth creamy peanut butter fudge made from real roasted peanuts.",
    details: "Pure peanut butter bliss cooked into a soft, velvety fudge slab that dissolves smoothly on the tongue.",
    ingredients: "Roasted peanuts, sugar, butter, milk, vanilla, salt.",
    allergens: "Contains Peanuts, Milk, Dairy. Produced in a facility handling tree nuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-12",
    slug: "peanut-butter-pie-fudge",
    title: "Peanut Butter Pie Fudge 1 lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/6D2C273F-9C0D-40DF-82B8-A4098748F7D6.jpg?v=1765042600&width=800",
    imageAlt: "Peanut Butter Pie Fudge with layered chocolate and peanut butter cream",
    description: "Layered peanut butter and chocolate fudge with graham cracker crust crumble notes.",
    details: "Inspired by southern peanut butter pie, featuring a layer of dark chocolate fudge topped with whipped peanut butter fudge.",
    ingredients: "Peanuts, sugar, butter, milk, cocoa, graham crumbs (wheat flour, graham flour, sugar, palm oil, honey), vanilla.",
    allergens: "Contains Peanuts, Milk, Wheat, Dairy. Produced on shared equipment with tree nuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-13",
    slug: "reeses-peanut-butter-fudge",
    title: "Reeses Peanut Butter Fudge 1lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-tasty-nougats-plate_23-2149646355.jpg",
    imageAlt: "Reeses Peanut Butter Fudge topped with chopped Reese's peanut butter cups",
    description: "Chocolate peanut butter fudge topped with chopped Reese's Peanut Butter Cups.",
    details: "Decadent milk chocolate and peanut butter fudge crowned with authentic chopped Reese's Peanut Butter Cups.",
    ingredients: "Sugar, butter, milk, peanut butter, cocoa, Reese's Peanut Butter Cups (milk chocolate, peanuts, sugar, dextrose, salt, TBHQ).",
    allergens: "Contains Peanuts, Milk, Dairy, Soy. Produced in a facility processing tree nuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-14",
    slug: "vanilla-fudge",
    title: "Vanilla Fudge 1 lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/EA48F320-4CB6-4A16-B77B-80606665E88E.jpg?v=1765042686&width=800",
    imageAlt: "Pure Vanilla Cream Fudge 1 lb block",
    description: "Pure vanilla cream fudge made with real Madagascar vanilla beans.",
    details: "Simple, elegant, and ultra-creamy. Made with pure Madagascar vanilla extract, real farm butter, and heavy cream.",
    ingredients: "Sugar, butter, heavy cream, milk, Madagascar vanilla bean extract, salt.",
    allergens: "Contains Milk, Dairy. Produced in a facility handling peanuts, tree nuts, soy.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-15",
    slug: "vanilla-sea-salt-caramel-fudge",
    title: "Vanilla Sea Salt Caramel Fudge 1lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/A35A9493-58A3-4807-9151-C13C81775244.jpg?v=1765042749&width=800",
    imageAlt: "Vanilla Sea Salt Caramel Fudge slice with caramel swirls",
    description: "Vanilla fudge swirled with rich golden caramel and flaky sea salt.",
    details: "Sweet white vanilla cream fudge ribboned with slow-cooked caramel and topped with coarse sea salt.",
    ingredients: "Sugar, butter, heavy cream, vanilla extract, corn syrup, brown sugar, sea salt.",
    allergens: "Contains Milk, Dairy. Produced on shared equipment with nuts and soy.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "fudge-16",
    slug: "vanilla-turtle-fudge",
    title: "Vanilla Turtle Fudge 1 lb",
    supplierPrice: 20.00,
    price: 24.00,
    priceFormatted: "$24.00",
    category: "Fudge",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/98A7F4E5-AC4B-4F02-BC97-1BC6A31800F4.jpg?v=1765042574&width=800",
    imageAlt: "Vanilla Turtle Fudge loaded with caramel and pecans",
    description: "Vanilla cream fudge loaded with buttery caramel and crisp Georgia pecans.",
    details: "A twist on classic turtle fudge featuring creamy vanilla fudge beneath a layer of caramel and toasted pecans.",
    ingredients: "Sugar, butter, milk, pecans, caramel, vanilla extract, salt.",
    allergens: "Contains Pecans (Tree Nuts), Milk, Dairy. Produced on shared equipment with peanuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },

  // --- DUBAI CHOCOLATE (3 Products) ---
  {
    id: "dubai-1",
    slug: "dubai-chocolate-bar",
    title: "Dubai Chocolate Bar",
    supplierPrice: 14.99,
    price: 17.99,
    priceFormatted: "$17.99",
    category: "Dubai Chocolate",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/F9293627-364F-4C7A-8986-F900F37D2BD9.jpg?v=1765039312&width=800",
    imageAlt: "Dubai Chocolate Bar showing crunchy pistachio kataifi center",
    description: "The viral Dubai chocolate bar handcrafted with crunchy toasted kataifi pastry, rich pistachio cream, and enrobed in fine milk chocolate.",
    details: "Handmade daily in our confection kitchen. Filled with authentic toasted Turkish kataifi threads, 100% pure pistachio paste, tahini, and coated in rich Belgian milk chocolate.",
    ingredients: "Milk chocolate (sugar, cocoa butter, milk, cocoa mass, soy lecithin, vanilla), pistachio cream (pistachios, sugar, vegetable oil, milk powder), kataifi dough (wheat flour, water, salt), tahini, butter.",
    allergens: "Contains Pistachios (Tree Nuts), Wheat (Gluten), Milk, Sesame, Soy. Produced in a facility handling peanuts.",
    inStock: true,
    availability: "In Stock - High Demand Item",
    options: [{ name: "Size", values: ["Standard Bar (200g)"] }]
  },
  {
    id: "dubai-2",
    slug: "labubu-dubai-chocolate",
    title: "Labubu Dubai Chocolate",
    supplierPrice: 14.99,
    price: 17.99,
    priceFormatted: "$17.99",
    category: "Dubai Chocolate",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/48F9B7C9-9D9D-4D15-865C-CB9D6F7AD3A1.jpg?v=1765039377&width=800",
    imageAlt: "Labubu design Dubai Chocolate Bar filled with pistachio kataifi",
    description: "Special edition Labubu molded design filled with pistachio cream and crispy kataifi pastry enrobed in milk chocolate.",
    details: "Limited collectible character mold filled with our signature crispy pistachio kataifi cream.",
    ingredients: "Milk chocolate, pistachio paste, kataifi shredded pastry, tahini, butter, natural food colors.",
    allergens: "Contains Pistachios (Tree Nuts), Wheat, Milk, Sesame, Soy.",
    inStock: true,
    availability: "In Stock - Limited Edition",
    options: [{ name: "Design", values: ["Labubu Mold"] }]
  },
  {
    id: "dubai-3",
    slug: "mega-dubai-chocolate-bar",
    title: "Mega Dubai Chocolate Bar",
    supplierPrice: 24.99,
    price: 29.99,
    priceFormatted: "$29.99",
    category: "Dubai Chocolate",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/9E8C7757-229D-48A5-9C64-4200B5150D84.jpg?v=1765041097&width=800",
    imageAlt: "Mega Dubai Chocolate Bar extra thick bar",
    description: "Extra large edition of our signature Dubai bar packed with over double the pistachio kataifi filling and fine chocolate.",
    details: "Over 400g of luxurious chocolate loaded with double-stuffed roasted kataifi and rich pistachio cream.",
    ingredients: "Milk chocolate, pure pistachio cream, toasted kataifi pastry, tahini, butter.",
    allergens: "Contains Pistachios (Tree Nuts), Wheat, Milk, Sesame, Soy.",
    inStock: true,
    availability: "In Stock - Great for Sharing",
    options: [{ name: "Size", values: ["Mega Bar (400g)"] }]
  },

  // --- TURTLES (2 Products) ---
  {
    id: "turtles-1",
    slug: "pecan-turtles",
    title: "Pecan Turtles",
    supplierPrice: 16.50,
    price: 19.80,
    priceFormatted: "$19.80",
    category: "Turtles",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/DBC36F05-F86B-4FCC-A7E9-C8EA74990B0F.jpg?v=1765042714&width=800",
    imageAlt: "Fresh Pecan Turtles with caramel and chocolate coating",
    description: "Fresh Georgia pecans topped with gooey homemade caramel and dipped in rich milk or dark chocolate.",
    details: "A traditional confectionery favorite. Crisp roasted pecans smothered in chewy caramel and hand-dipped.",
    ingredients: "Pecans, caramel (corn syrup, sugar, milk, butter, cream, salt), chocolate (milk chocolate or dark chocolate).",
    allergens: "Contains Pecans (Tree Nuts), Milk, Dairy. Produced on shared equipment with peanuts and soy.",
    inStock: true,
    availability: "In Stock - Fresh Daily",
    options: [
      { name: "Chocolate Type", values: ["Milk Chocolate", "Dark Chocolate"] }
    ]
  },
  {
    id: "turtles-2",
    slug: "cashew-turtles",
    title: "Cashew Turtles",
    supplierPrice: 16.50,
    price: 19.80,
    priceFormatted: "$19.80",
    category: "Turtles",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/FC5E5D35-3023-422B-8575-065F74D72D5C.jpg?v=1765044525&width=800",
    imageAlt: "Cashew Turtles with caramel and rich chocolate",
    description: "Crunchy roasted cashews smothered in rich caramel and coated in decadent chocolate.",
    details: "Creamy whole cashews layered with buttery caramel and drenched in velvety chocolate.",
    ingredients: "Cashews, caramel (corn syrup, sugar, milk, butter, salt), milk or dark chocolate.",
    allergens: "Contains Cashews (Tree Nuts), Milk, Dairy. Produced on shared equipment with peanuts.",
    inStock: true,
    availability: "In Stock - Fresh Daily",
    options: [
      { name: "Chocolate Type", values: ["Milk Chocolate", "Dark Chocolate"] }
    ]
  },

  // --- CARAMEL POPCORN (3 Products) ---
  {
    id: "popcorn-1",
    slug: "caramel-popcorn",
    title: "Caramel Popcorn",
    supplierPrice: 11.99,
    price: 14.39,
    priceFormatted: "$14.39",
    category: "Caramel Popcorn",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/5CDA499E-BBBB-45C9-B7C7-C7A2A0F4A8B7.jpg?v=1768497480&width=800",
    imageAlt: "Golden artisanal Caramel Popcorn bag",
    description: "Freshly popped jumbo gourmet popcorn tossed in our signature copper-kettle caramel glaze.",
    details: "Air-popped non-GMO popcorn kernels coated in rich butter caramel cooked fresh daily.",
    ingredients: "Popcorn, brown sugar, butter, corn syrup, molasses, salt, baking soda, soy lecithin.",
    allergens: "Contains Milk, Dairy, Soy. Processed in a facility that handles peanuts and tree nuts.",
    inStock: true,
    availability: "In Stock - Fresh Bagged",
    options: [{ name: "Bag Size", values: ["Regular Bag"] }]
  },
  {
    id: "popcorn-2",
    slug: "caramel-popcorn-with-milk-chocolate",
    title: "Caramel Popcorn with Milk Chocolate",
    supplierPrice: 12.99,
    price: 15.59,
    priceFormatted: "$15.59",
    category: "Caramel Popcorn",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/9290B286-A311-410A-AA8F-CDE03219C746.jpg?v=1765045083&width=800",
    imageAlt: "Caramel Popcorn drizzled with smooth milk chocolate",
    description: "Classic caramel popcorn drizzled with generous streaks of creamy milk chocolate.",
    details: "Our crunchy caramel popcorn taken to the next level with heavy ribbons of real milk chocolate.",
    ingredients: "Popcorn, caramel glaze (sugar, butter, molasses, salt), milk chocolate (sugar, cocoa butter, milk, cocoa mass, soy lecithin).",
    allergens: "Contains Milk, Dairy, Soy. Produced in a facility handling peanuts and tree nuts.",
    inStock: true,
    availability: "In Stock - Fresh Bagged",
    options: [{ name: "Bag Size", values: ["Drizzled Bag"] }]
  },
  {
    id: "popcorn-3",
    slug: "caramel-popcorn-with-peanuts",
    title: "Caramel Popcorn with Peanuts",
    supplierPrice: 12.99,
    price: 15.59,
    priceFormatted: "$15.59",
    category: "Caramel Popcorn",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/2EB04975-2A36-4223-80E3-08358BBA85E6.jpg?v=1765044814&width=800",
    imageAlt: "Caramel Popcorn tossed with whole roasted peanuts",
    description: "Golden caramel popcorn mixed with whole roasted salted peanuts for a sweet-and-salty crunch.",
    details: "Classic boardwalk caramel corn blended with crunchy Virginia peanuts.",
    ingredients: "Popcorn, roasted peanuts, brown sugar, butter, corn syrup, salt, baking soda.",
    allergens: "Contains Peanuts, Milk, Dairy. Produced on shared equipment with tree nuts.",
    inStock: true,
    availability: "In Stock - Fresh Bagged",
    options: [{ name: "Bag Size", values: ["Peanut Bag"] }]
  },

  // --- HOMEMADE CHOCOLATES (10 Products) ---
  {
    id: "choc-1",
    slug: "buckeyes",
    title: "Buckeyes",
    supplierPrice: 8.50,
    price: 10.20,
    priceFormatted: "$10.20",
    category: "Homemade Chocolates",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/0C91EE33-0F5F-4C3E-9526-F72BFA15B3F4.jpg?v=1765039141&width=800",
    imageAlt: "Handmade peanut butter Buckeyes dipped in chocolate",
    description: "Rich, creamy peanut butter centers dipped in smooth milk, dark, or white chocolate for classic melt-in-your-mouth bliss.",
    details: "Authentic Midwest recipe. Whipped sweet peanut butter balls partially submerged in rich melted chocolate.",
    ingredients: "Peanut butter, confectioners sugar, butter, chocolate (milk, dark, or white), vanilla, salt.",
    allergens: "Contains Peanuts, Milk, Dairy. Produced in a facility handling tree nuts and soy.",
    inStock: true,
    availability: "In Stock - Fresh Daily",
    options: [
      { name: "Flavor", values: ["Milk Chocolate", "Dark Chocolate", "White Chocolate"] }
    ]
  },
  {
    id: "choc-2",
    slug: "chocolate-covered-bacon",
    title: "Chocolate-Covered Bacon",
    supplierPrice: 4.99,
    price: 5.99,
    priceFormatted: "$5.99",
    category: "Homemade Chocolates",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/81367CAF-74BC-45FB-84DC-79B7E27969EC.jpg?v=1764965479&width=800",
    imageAlt: "Crispy strip of Chocolate-Covered Bacon",
    description: "Crispy hardwood-smoked bacon dipped in rich milk chocolate for an unforgettable savory-sweet crunch.",
    details: "Thick-cut hardwood smoked bacon fried crisp and hand-enrobed in creamy milk chocolate.",
    ingredients: "Pork bacon (cured with water, salt, sugar, sodium phosphate, sodium erythorbate, sodium nitrite), milk chocolate.",
    allergens: "Contains Milk, Dairy, Pork. Processed in a facility handling nuts.",
    inStock: true,
    availability: "In Stock - Store Favorite",
    options: [{ name: "Portion", values: ["1 Strip"] }]
  },
  {
    id: "choc-3",
    slug: "chocolate-covered-caramels",
    title: "Chocolate-Covered Caramels",
    supplierPrice: 2.50,
    price: 3.00,
    priceFormatted: "$3.00",
    category: "Homemade Chocolates",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/0C90055E-87DC-46E0-BC98-F99D2D6986E5.jpg?v=1764965510&width=800",
    imageAlt: "Chocolate-Covered Caramels square",
    description: "Chewy homemade caramel centers enrobed in velvety milk or dark chocolate.",
    details: "Slow-cooked butter caramel cut into squares and coated in thick gourmet chocolate.",
    ingredients: "Sugar, butter, heavy cream, corn syrup, salt, chocolate (milk or dark).",
    allergens: "Contains Milk, Dairy. Processed on shared equipment with peanuts and tree nuts.",
    inStock: true,
    availability: "In Stock - Fresh Daily",
    options: [
      { name: "Chocolate Type", values: ["Milk Chocolate", "Dark Chocolate"] }
    ]
  },
  {
    id: "choc-4",
    slug: "chocolate-covered-marshmallows",
    title: "Chocolate-Covered Marshmallows",
    supplierPrice: 4.99,
    price: 5.99,
    priceFormatted: "$5.99",
    category: "Homemade Chocolates",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/84F29747-9F92-4BC9-9091-22081B49206E.jpg?v=1764965338&width=800",
    imageAlt: "Jumbo Chocolate-Covered Marshmallows on a stick",
    description: "Fluffy jumbo marshmallows drenched in smooth chocolate.",
    details: "Fresh fluffy marshmallows dipped in melted chocolate and decorated with chocolate drizzle.",
    ingredients: "Marshmallows (corn syrup, sugar, modified food starch, gelatin, water, natural flavor), milk chocolate.",
    allergens: "Contains Milk, Gelatin. Processed on shared equipment with nuts and soy.",
    inStock: true,
    availability: "In Stock - Fresh Daily",
    options: [{ name: "Pack", values: ["Standard Pack"] }]
  },
  {
    id: "choc-5",
    slug: "chocolate-covered-oreos",
    title: "Chocolate-Covered Oreos",
    supplierPrice: 2.50,
    price: 3.00,
    priceFormatted: "$3.00",
    category: "Homemade Chocolates",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/IMG_0602.jpg?v=1765046293&width=800",
    imageAlt: "Hand-dipped Chocolate-Covered Oreo cookie",
    description: "Classic Oreo sandwich cookies hand-dipped in rich milk, dark, or white chocolate.",
    details: "Double-stuffed Oreo cookies drenched completely in thick gourmet chocolate glaze.",
    ingredients: "Oreo cookies (unbleached enriched flour, sugar, palm oil, cocoa, high fructose corn syrup, soy lecithin, chocolate), milk/dark/white chocolate.",
    allergens: "Contains Wheat (Gluten), Milk, Soy. Produced in a facility handling peanuts and tree nuts.",
    inStock: true,
    availability: "In Stock - Fresh Daily",
    options: [
      { name: "Chocolate Type", values: ["Milk Chocolate", "Dark Chocolate", "White Chocolate"] }
    ]
  },
  {
    id: "choc-6",
    slug: "chocolate-covered-pretzels",
    title: "Chocolate-Covered Pretzels",
    supplierPrice: 2.50,
    price: 3.00,
    priceFormatted: "$3.00",
    category: "Homemade Chocolates",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/IMG_0598.jpg?v=1765047144&width=800",
    imageAlt: "Crispy Chocolate-Covered Pretzel twists",
    description: "Salty, crispy pretzel twists covered in sweet, silky chocolate.",
    details: "Crunchy salted pretzel twists hand-dipped in gourmet chocolate.",
    ingredients: "Pretzels (enriched wheat flour, salt, corn oil, malt syrup, yeast), milk or dark chocolate.",
    allergens: "Contains Wheat (Gluten), Milk, Dairy. Produced on shared equipment with peanuts.",
    inStock: true,
    availability: "In Stock - Fresh Daily",
    options: [
      { name: "Chocolate Type", values: ["Milk Chocolate", "Dark Chocolate"] }
    ]
  },
  {
    id: "choc-7",
    slug: "chocolate-covered-rice-krispy-treats",
    title: "Chocolate-Covered Rice Krispy Treats",
    supplierPrice: 4.99,
    price: 5.99,
    priceFormatted: "$5.99",
    category: "Homemade Chocolates",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/8A9ABF62-884C-46ED-91E9-EE5B3E60966A.jpg?v=1765039538&width=800",
    imageAlt: "Chocolate-Covered Rice Krispy Treat bar",
    description: "Crispy marshmallow rice cereal bar dipped in smooth milk chocolate.",
    details: "House-made crispy marshmallow square dipped halfway in melted chocolate.",
    ingredients: "Rice cereal (rice, sugar, salt, malt flavor), marshmallows, butter, milk chocolate.",
    allergens: "Contains Milk, Dairy. Produced on shared equipment with peanuts and tree nuts.",
    inStock: true,
    availability: "In Stock - Fresh Daily",
    options: [{ name: "Portion", values: ["Standard Bar"] }]
  },
  {
    id: "choc-8",
    slug: "chocolate-covered-twinkies",
    title: "Chocolate-Covered Twinkies",
    supplierPrice: 4.99,
    price: 5.99,
    priceFormatted: "$5.99",
    category: "Homemade Chocolates",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/AEBB13E0-5CB2-4123-B444-4711526F92D1.jpg?v=1765039803&width=800",
    imageAlt: "Chocolate-Covered Twinkie treat",
    description: "Classic cream-filled sponge cakes enrobed in velvety chocolate.",
    details: "Golden sponge cake with cream filling dipped completely in milk chocolate.",
    ingredients: "Twinkies (enriched wheat flour, sugar, corn syrup, water, palm oil, eggs, milk, modified food starch, leavening), milk chocolate.",
    allergens: "Contains Wheat, Eggs, Milk, Soy. Produced in a facility processing nuts.",
    inStock: true,
    availability: "In Stock - Boardwalk Favorite",
    options: [{ name: "Portion", values: ["Single Twinkie"] }]
  },
  {
    id: "choc-9",
    slug: "macaroons",
    title: "Macaroons",
    supplierPrice: 6.99,
    price: 8.39,
    priceFormatted: "$8.39",
    category: "Homemade Chocolates",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/43BB3446-7719-4A65-8AE1-483714B010A9.jpg?v=1765039291&width=800",
    imageAlt: "Chewy Coconut Macaroons dipped in chocolate",
    description: "Chewy toasted coconut macaroons dipped in rich dark chocolate.",
    details: "Moist shredded coconut baked golden brown and dipped in dark cocoa chocolate.",
    ingredients: "Shredded coconut, sweetened condensed milk, egg whites, vanilla extract, dark chocolate.",
    allergens: "Contains Coconut (Tree Nut), Egg, Milk. Produced on shared equipment with wheat and peanuts.",
    inStock: true,
    availability: "In Stock - Fresh Daily",
    options: [{ name: "Pack", values: ["Standard Pack"] }]
  },
  {
    id: "choc-10",
    slug: "peanut-butter-cups",
    title: "Peanut Butter Cups",
    supplierPrice: 6.99,
    price: 8.39,
    priceFormatted: "$8.39",
    category: "Homemade Chocolates",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/CE5A7F45-C643-43AB-A36C-264BFB0819BE.jpg?v=1765041053&width=800",
    imageAlt: "Jumbo handcrafted Peanut Butter Cup",
    description: "Jumbo handcrafted peanut butter cups filled with smooth, creamy peanut butter.",
    details: "Gigantic hand-poured chocolate cup filled to the brim with seasoned whipped peanut butter.",
    ingredients: "Peanut butter, powdered sugar, butter, chocolate (milk or dark), salt.",
    allergens: "Contains Peanuts, Milk, Dairy. Processed on shared equipment with tree nuts.",
    inStock: true,
    availability: "In Stock - Fresh Daily",
    options: [
      { name: "Chocolate Type", values: ["Milk Chocolate", "Dark Chocolate"] }
    ]
  },

  // --- BRITTLES & TOFFEE (4 Products) ---
  {
    id: "brittle-1",
    slug: "cashew-brittle",
    title: "Cashew Brittle 1lb",
    supplierPrice: 18.99,
    price: 22.79,
    priceFormatted: "$22.79",
    category: "Brittles & Toffee",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/7676A233-8753-49DB-8B05-EC674D01B717.jpg?v=1765045146&width=800",
    imageAlt: "Handcrafted Cashew Brittle golden sheet pieces",
    description: "Handcrafted copper-kettle butter brittle loaded with crunchy cashews.",
    details: "Thin, crispy golden brittle cooked in copper kettles with real butter and roasted whole cashews.",
    ingredients: "Cashews, cane sugar, butter, corn syrup, baking soda, salt, vanilla.",
    allergens: "Contains Cashews (Tree Nuts), Milk, Dairy. Produced on shared equipment with peanuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "brittle-2",
    slug: "english-toffee",
    title: "English Toffee",
    supplierPrice: 8.25,
    price: 9.90,
    priceFormatted: "$9.90",
    category: "Brittles & Toffee",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/F2602B34-F7DE-467B-9B86-4DBA4481032F.jpg?v=1765039339&width=800",
    imageAlt: "English Toffee coated in chocolate and topped with chopped almonds",
    description: "Crunchy butter toffee coated in chocolate and topped with finely chopped roasted almonds.",
    details: "Rich butter toffee cooked hard, enrobed in milk chocolate, and dusted with toasted almonds.",
    ingredients: "Butter, sugar, almonds, milk or dark chocolate, salt, vanilla.",
    allergens: "Contains Almonds (Tree Nuts), Milk, Dairy. Processed on shared equipment with peanuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [
      { name: "Chocolate Type", values: ["Milk Chocolate", "Dark Chocolate"] },
      { name: "Size", values: ["1/4 lb", "1/2 lb", "1 lb"] }
    ],
    variants: [
      { id: "brittle-2-quarter-lb", name: "1/4 lb", supplierPrice: 8.25, price: 9.90 },
      { id: "brittle-2-half-lb", name: "1/2 lb", supplierPrice: 15.00, price: 18.00 },
      { id: "brittle-2-1lb", name: "1 lb", supplierPrice: 28.00, price: 33.60 }
    ]
  },
  {
    id: "brittle-3",
    slug: "peanut-brittle",
    title: "Peanut Brittle 1lb",
    supplierPrice: 16.99,
    price: 20.39,
    priceFormatted: "$20.39",
    category: "Brittles & Toffee",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/160D6D82-F2B1-4E0F-82FD-E22B46897C0B.jpg?v=1765041373&width=800",
    imageAlt: "Traditional Peanut Brittle loaded with peanuts",
    description: "Traditional golden butter brittle packed with roasted peanuts.",
    details: "Grandma's original copper kettle recipe. Crunchy, airy butter brittle loaded with Virginia peanuts.",
    ingredients: "Peanuts, sugar, corn syrup, butter, baking soda, salt.",
    allergens: "Contains Peanuts, Milk, Dairy. Produced in a facility handling tree nuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },
  {
    id: "brittle-4",
    slug: "pecan-brittle",
    title: "Pecan Brittle 1lb",
    supplierPrice: 18.99,
    price: 22.79,
    priceFormatted: "$22.79",
    category: "Brittles & Toffee",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/8C57D926-27A0-4F37-AA3D-06F6261CB4A4.jpg?v=1765042636&width=800",
    imageAlt: "Golden Pecan Brittle packed with Georgia pecans",
    description: "Rich butter brittle made with fresh roasted Georgia pecans.",
    details: "Southern classic brittle cooked to golden perfection with sweet butter and crisp pecans.",
    ingredients: "Pecans, sugar, butter, corn syrup, baking soda, salt.",
    allergens: "Contains Pecans (Tree Nuts), Milk, Dairy. Produced on shared equipment with peanuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [{ name: "Size", values: ["1 lb"] }]
  },

  // --- NUT CLUSTERS (4 Products) ---
  {
    id: "cluster-1",
    slug: "almond-clusters",
    title: "Almond Clusters",
    supplierPrice: 8.25,
    price: 9.90,
    priceFormatted: "$9.90",
    category: "Nut Clusters",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/cluster.heic?v=1765048227&width=800",
    imageAlt: "Crunchy Almond Clusters in milk chocolate",
    description: "Crunchy roasted almonds dipped in smooth milk or dark chocolate for a timeless treat.",
    details: "Whole roasted California almonds clustered together in rich gourmet chocolate.",
    ingredients: "Almonds, milk or dark chocolate (sugar, cocoa butter, milk, cocoa mass, soy lecithin, vanilla).",
    allergens: "Contains Almonds (Tree Nuts), Milk, Soy. Produced on shared equipment with peanuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [
      { name: "Chocolate Type", values: ["Milk Chocolate", "Dark Chocolate"] },
      { name: "Size", values: ["1/4 lb", "1/2 lb", "1 lb"] }
    ],
    variants: [
      { id: "cluster-1-quarter-lb", name: "1/4 lb", supplierPrice: 8.25, price: 9.90 },
      { id: "cluster-1-half-lb", name: "1/2 lb", supplierPrice: 15.00, price: 18.00 },
      { id: "cluster-1-1lb", name: "1 lb", supplierPrice: 28.00, price: 33.60 }
    ]
  },
  {
    id: "cluster-2",
    slug: "cashew-clusters",
    title: "Cashew Clusters",
    supplierPrice: 8.25,
    price: 9.90,
    priceFormatted: "$9.90",
    category: "Nut Clusters",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/216E68ED-ED94-44E8-9273-E0B6B6AD8010.jpg?v=1765045124&width=800",
    imageAlt: "Cashew Clusters dipped in rich chocolate",
    description: "Premium roasted cashews clustered in sweet milk or dark chocolate.",
    details: "Generous clusters of salted whole cashews bound in smooth chocolate.",
    ingredients: "Cashews, milk or dark chocolate.",
    allergens: "Contains Cashews (Tree Nuts), Milk, Soy. Produced on shared equipment with peanuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [
      { name: "Chocolate Type", values: ["Milk Chocolate", "Dark Chocolate"] },
      { name: "Size", values: ["1/4 lb", "1/2 lb", "1 lb"] }
    ],
    variants: [
      { id: "cluster-2-quarter-lb", name: "1/4 lb", supplierPrice: 8.25, price: 9.90 },
      { id: "cluster-2-half-lb", name: "1/2 lb", supplierPrice: 15.00, price: 18.00 },
      { id: "cluster-2-1lb", name: "1 lb", supplierPrice: 28.00, price: 33.60 }
    ]
  },
  {
    id: "cluster-3",
    slug: "coconut-clusters",
    title: "Coconut Clusters",
    supplierPrice: 8.25,
    price: 9.90,
    priceFormatted: "$9.90",
    category: "Nut Clusters",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/0445FAC3-0452-4823-AD0C-A70FAA04AC01.jpg?v=1765039833&width=800",
    imageAlt: "Toasted Coconut Clusters in chocolate",
    description: "Toasted coconut flakes clustered with luscious milk or dark chocolate.",
    details: "Crispy toasted coconut flakes tossed in melted chocolate and set into bite-sized clusters.",
    ingredients: "Toasted coconut, milk or dark chocolate.",
    allergens: "Contains Coconut (Tree Nut), Milk, Soy. Produced on shared equipment with peanuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [
      { name: "Chocolate Type", values: ["Milk Chocolate", "Dark Chocolate"] },
      { name: "Size", values: ["1/4 lb", "1/2 lb", "1 lb"] }
    ],
    variants: [
      { id: "cluster-3-quarter-lb", name: "1/4 lb", supplierPrice: 8.25, price: 9.90 },
      { id: "cluster-3-half-lb", name: "1/2 lb", supplierPrice: 15.00, price: 18.00 },
      { id: "cluster-3-1lb", name: "1 lb", supplierPrice: 28.00, price: 33.60 }
    ]
  },
  {
    id: "cluster-4",
    slug: "peanut-clusters",
    title: "Peanut Clusters",
    supplierPrice: 8.25,
    price: 9.90,
    priceFormatted: "$9.90",
    category: "Nut Clusters",
    imageSrc: "https://deliciousfudge.com/cdn/shop/files/9243B5BB-636F-4BE8-89E0-5504B59C5E6E.jpg?v=1765042618&width=800",
    imageAlt: "Roasted Peanut Clusters bound in chocolate",
    description: "Roasted peanuts clustered in rich milk or dark chocolate.",
    details: "Fresh roasted salted peanuts smothered in smooth milk or dark chocolate.",
    ingredients: "Peanuts, salt, milk or dark chocolate.",
    allergens: "Contains Peanuts, Milk, Soy. Produced on shared equipment with tree nuts.",
    inStock: true,
    availability: "In Stock - Made Fresh Daily",
    options: [
      { name: "Chocolate Type", values: ["Milk Chocolate", "Dark Chocolate"] },
      { name: "Size", values: ["1/4 lb", "1/2 lb", "1 lb"] }
    ],
    variants: [
      { id: "cluster-4-quarter-lb", name: "1/4 lb", supplierPrice: 8.25, price: 9.90 },
      { id: "cluster-4-half-lb", name: "1/2 lb", supplierPrice: 15.00, price: 18.00 },
      { id: "cluster-4-1lb", name: "1 lb", supplierPrice: 28.00, price: 33.60 }
    ]
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug || p.id === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return PRODUCTS;
  return PRODUCTS.filter(p => p.category === category);
}

export function getProductExternalUrl(product: Product, variant?: ProductVariant): string {
  if (variant?.externalCheckoutUrl) return variant.externalCheckoutUrl;
  if (product.externalCheckoutUrl) return product.externalCheckoutUrl;
  if (product.externalUrl) return product.externalUrl;
  const slug = product.slug;
  const customHandles: Record<string, string> = {
    "caramel-brownie-fudge": "chocolate-brownie-fudge",
    "chocolate-peanut-butter-fudge": "chocolate-peanut-butter-fudge-1lb",
    "chocolate-turtle-fudge": "chocolate-turtle-fudge-1lb",
    "dark-sea-salt-caramel-fudge": "dark-sea-salt-caramel-fudge-1-lb",
    "fudge-custom-slice": "fudge",
    "maple-walnut-fudge": "maple-walnut-fudge-1lb",
    "milk-chocolate-fudge": "milk-chocolate-fudge-1lb",
    "milk-chocolate-sea-salt-caramel-fudge": "milk-chocolate-sea-salt-caramel-fudge-1-lb",
    "milk-chocolate-walnut-fudge": "milk-chocolate-walnut-fudge-1lb",
    "oreo-fudge": "oreo-fudge-1-lb",
    "peanut-butter-fudge": "peanut-butter-fudge-1lb",
    "peanut-butter-pie-fudge": "peanut-butter-pie-fudge-1-lb",
    "reeses-peanut-butter-fudge": "reeses-peanut-butter-fudge-1lb",
    "vanilla-fudge": "vanilla-fudge-1lb",
    "vanilla-sea-salt-caramel-fudge": "vanilla-sea-salt-caramel-fudge-1-lb",
    "vanilla-turtle-fudge": "vanilla-turtle-fudge-1lb",
    "cashew-brittle": "cashew-brittle-1lb",
    "peanut-brittle": "peanut-brittle-1lb",
    "pecan-brittle": "pecan-brittle-1lb",
  };
  const handle = customHandles[slug] || slug;
  return `https://deliciousfudge.com/products/${handle}`;
}

export function getCategoryExternalUrl(category: string): string {
  switch (category) {
    case "Fudge":
      return "https://deliciousfudge.com/collections/fudge";
    case "Dubai Chocolate":
      return "https://deliciousfudge.com/collections/dubai-chocolate";
    case "Turtles":
      return "https://deliciousfudge.com/collections/turtles";
    case "Homemade Chocolates":
      return "https://deliciousfudge.com/collections/homemade-chocolates";
    default:
      return "https://deliciousfudge.com/collections/all";
  }
}
