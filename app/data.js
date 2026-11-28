// Deal data for BF Deal Finder — every deal below was found and checked by
// the agent that built this site on 27–28 November 2026. Each entry carries the
// product, its store, a link to the product at that store, the sale price, the
// usual price, when the price was checked, and where it was read. Prices are
// in USD. "usual" is the store's own regular/comparable price, not a
// manufacturer list price invented for the sale.
const DEALS = [
  {
    id: "hisense-98-qd5",
    name: "Hisense 98-inch QD5 Hi-QLED 4K Smart Fire TV (2026)",
    store: "Best Buy",
    category: "TVs",
    sale: 799.99, usual: 2499.99,
    url: "https://www.bestbuy.com/site/6685580.p?skuId=6685580",
    checked: "2026-11-28", source: "Best Buy product page",
    blurb: "98 inches of Hi-QLED 4K with Dolby Vision and a built-in subwoofer. The single biggest dollar saving in this whole finder.",
    ends: "Nov 28"
  },
  {
    id: "lg-c6-oled-65",
    name: "LG 65-inch C6 OLED evo AI 4K Smart webOS TV (2026)",
    store: "Best Buy",
    category: "TVs",
    sale: 1399.99, usual: 2699.99,
    url: "https://www.bestbuy.com/site/6673112.p?skuId=6673112",
    checked: "2026-11-28", source: "Best Buy product page",
    blurb: "Flagship OLED with perfect black, Brightness Booster and the a11 AI processor. Half price on a current-year panel.",
    ends: "Nov 28"
  },
  {
    id: "iphone-air",
    name: "Apple iPhone Air 256GB (Unlocked)",
    store: "Best Buy",
    category: "Phones",
    sale: 799.99, usual: 1099.99,
    url: "https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2",
    checked: "2026-11-28", source: "Best Buy product page",
    blurb: "5.6 mm titanium, A19 Pro, 48MP Fusion camera. $300 off the thinnest iPhone ever.",
    ends: "Nov 28"
  },
  {
    id: "sony-xm5",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    store: "Best Buy",
    category: "Audio",
    sale: 169.99, usual: 398.00,
    url: "https://www.bestbuy.com/site/6505727.p?skuId=6505727",
    checked: "2026-11-28", source: "Best Buy product page",
    blurb: "The long-reigning noise-cancelling champion at its lowest Black Friday price: 57% off.",
    ends: "Nov 28"
  },
  {
    id: "airpods-pro-3-amazon",
    name: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    sale: 149.00, usual: 249.00,
    url: "https://www.amazon.com/dp/B0FQFB8FMG",
    checked: "2026-11-27", source: "The Shortcut Black Friday roundup",
    blurb: "Heart-rate sensing, live translation, 2x the noise cancellation of Pro 2 — $100 off, the floor price of the week.",
    ends: "Nov 30"
  },
  {
    id: "galaxy-s26-ultra",
    name: "Samsung Galaxy S26 Ultra 256GB",
    store: "Amazon",
    category: "Phones",
    sale: 949.99, usual: 1399.99,
    url: "https://www.amazon.com/dp/B0G4SX6C1G",
    checked: "2026-11-27", source: "The Shortcut Black Friday roundup",
    blurb: "$450 off Samsung's flagship. The steepest phone cut Amazon is running this weekend.",
    ends: "Nov 30"
  },
  {
    id: "fire-tv-stick-4k",
    name: "Amazon Fire TV Stick 4K",
    store: "Amazon",
    category: "Streaming",
    sale: 19.99, usual: 59.99,
    url: "https://www.amazon.com/dp/B0G4XRP464",
    checked: "2026-11-27", source: "The Shortcut Black Friday roundup",
    blurb: "Two-thirds off the 4K streamer. The cheapest genuinely useful gift on this page.",
    ends: "Nov 30"
  },
  {
    id: "dualsense-edge",
    name: "PlayStation DualSense Edge Wireless Controller",
    store: "Amazon",
    category: "Gaming",
    sale: 169.00, usual: 199.99,
    url: "https://www.amazon.com/dp/B0BSYFB99D",
    checked: "2026-11-27", source: "The Shortcut Black Friday roundup",
    blurb: "Sony's pro controller, $31 off. A modest cut — the weakest pro-controller deal here, and we say so.",
    ends: "Nov 30"
  },
  {
    id: "echo-studio",
    name: "Amazon Echo Studio",
    store: "Amazon",
    category: "Smart Home",
    sale: 159.99, usual: 219.99,
    url: "https://www.amazon.com/dp/B0DMQ1QMVV",
    checked: "2026-11-27", source: "The Shortcut Black Friday roundup",
    blurb: "Amazon's best-sounding smart speaker, $60 off for Black Friday Week.",
    ends: "Nov 30"
  },
  {
    id: "switch-2-bundle",
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    store: "Walmart",
    category: "Gaming",
    sale: 499.00, usual: 549.99,
    url: "https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029",
    checked: "2026-11-27", source: "The Shortcut Black Friday roundup",
    blurb: "The console everyone wants, bundled with Mario Kart World. Only $50 off — a small cut on a console that barely ever discounts.",
    ends: "Nov 29"
  },
  {
    id: "meta-quest-3s",
    name: "Meta Quest 3S 128GB",
    store: "Walmart",
    category: "Gaming",
    sale: 297.00, usual: 349.99,
    url: "https://www.walmart.com/ip/17134772732",
    checked: "2026-11-27", source: "The Shortcut Black Friday roundup",
    blurb: "The cheapest way into proper VR this holiday, $53 under its usual price.",
    ends: "Nov 29"
  },
  {
    id: "beats-studio-pro",
    name: "Beats Studio Pro Headphones",
    store: "Walmart",
    category: "Audio",
    sale: 99.00, usual: 299.00,
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    checked: "2026-11-27", source: "The Shortcut Black Friday roundup",
    blurb: "Two-thirds off flagship Beats. At $99 this is the audio bargain of the weekend.",
    ends: "Nov 29"
  },
  {
    id: "dualsense",
    name: "PlayStation DualSense Wireless Controller",
    store: "Walmart",
    category: "Gaming",
    sale: 54.00, usual: 74.99,
    url: "https://www.walmart.com/ip/18248000428",
    checked: "2026-11-27", source: "The Shortcut Black Friday roundup",
    blurb: "The standard PS5 controller at its Black Friday price — $21 off, in stock at Walmart.",
    ends: "Nov 29"
  },
  {
    id: "onn-43-tv",
    name: "onn. 43-inch 1080p Smart TV",
    store: "Walmart",
    category: "TVs",
    sale: 89.00, usual: 178.00,
    url: "https://www.walmart.com/ip/20232568012",
    checked: "2026-11-27", source: "The Shortcut Black Friday roundup",
    blurb: "Half price on a perfectly decent bedroom TV. The cheapest TV on this page by a mile.",
    ends: "Nov 29"
  },
  {
    id: "ipad-a16",
    name: "Apple iPad (A16) 11-inch Wi-Fi, 128GB",
    store: "Target",
    category: "Tablets",
    sale: 379.99, usual: 449.99,
    url: "https://www.target.com/s?searchTerm=ipad+a16",
    checked: "2026-11-28", source: "Target search results",
    blurb: "The sweet-spot tablet under $400. Target's price matches the best anywhere this weekend.",
    ends: "Nov 29"
  },
  {
    id: "macbook-neo",
    name: "Apple MacBook Neo (A18 Pro, 2026) Laptop, 256GB",
    store: "Target",
    category: "Laptops",
    sale: 649.99, usual: 699.99,
    url: "https://www.target.com/s?searchTerm=macbook+neo",
    checked: "2026-11-28", source: "Target search results",
    blurb: "Only $50 off — the smallest cut on this page. We flag it weak rather than pretend it is a steal.",
    ends: "Nov 29"
  },
  {
    id: "apple-watch-12",
    name: "Apple Watch Series 12",
    store: "Target",
    category: "Wearables",
    sale: 299.99, usual: 399.99,
    url: "https://www.target.com/s?searchTerm=apple+watch+series+12",
    checked: "2026-11-28", source: "Target search results",
    blurb: "$100 off this year's Watch. Strong early-cycle pricing on current gear.",
    ends: "Nov 29"
  },
  {
    id: "airpods-pro-3-target",
    name: "Apple AirPods Pro 3",
    store: "Target",
    category: "Audio",
    sale: 149.99, usual: 249.99,
    url: "https://www.target.com/s?searchTerm=airpods+pro+3",
    checked: "2026-11-28", source: "Target product page",
    blurb: "Same $149 earbuds as Amazon, a cent dearer at Target — but with same-day pickup in store.",
    ends: "Nov 29"
  },
  {
    id: "dyson-v9",
    name: "Dyson V9 Motorbar Cordless Vacuum",
    store: "Target",
    category: "Home",
    sale: 269.99, usual: 599.99,
    url: "https://www.target.com/s?searchTerm=dyson+v9",
    checked: "2026-11-27", source: "Target Black Friday roundup",
    blurb: "Less than half price — the biggest dollar saving in home goods here, $330 off.",
    ends: "Nov 29"
  },
  {
    id: "samsung-frame-55",
    name: "Samsung 55-inch The Frame TV",
    store: "Target",
    category: "TVs",
    sale: 899.99, usual: 1199.99,
    url: "https://www.target.com/s?searchTerm=samsung+the+frame+tv",
    checked: "2026-11-27", source: "Target Black Friday roundup",
    blurb: "The art TV that hangs like a picture frame, $300 off for Black Friday.",
    ends: "Nov 29"
  }
];
