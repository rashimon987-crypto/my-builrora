"use strict";
// Ready-made demo shops: one per template, with sample categories and products.
const DEMO_DATA = {
  fashion: ["Fashion Hub", ["Women", "Men"], ["Women|Silk Saree|1499", "Women|Cotton Kurti|599", "Women|Designer Lehenga|3499", "Men|Formal Shirt|799", "Men|Linen Kurta|999", "Men|Denim Jeans|1199"]],
  grocery: ["Fresh Basket", ["Vegetables", "Staples"], ["Vegetables|Tomato 1 kg|40", "Vegetables|Onion 1 kg|35", "Vegetables|Banana 1 kg|60", "Staples|Rice 5 kg|325", "Staples|Sunflower Oil 1 L|145", "Staples|Sugar 1 kg|48"]],
  bakery: ["Sweet Oven", ["Cakes", "Snacks"], ["Cakes|Chocolate Cake 1 kg|750", "Cakes|Black Forest 500 g|420", "Cakes|Plum Cake|350", "Snacks|Veg Puffs (4)|80", "Snacks|Butter Cookies|120", "Snacks|Fresh Bun (6)|60"]],
  electronics: ["Gadget Zone", ["Audio", "Accessories"], ["Audio|Bluetooth Earbuds|1299", "Audio|Wired Headphones|499", "Audio|Speaker 10W|1799", "Accessories|Power Bank 10000 mAh|999", "Accessories|USB-C Cable|199", "Accessories|Smart Watch|2499"]],
  mobile: ["Mobile Point", ["Phones", "Covers"], ["Phones|Smartphone 6/128 GB|12999", "Phones|Smartphone 8/256 GB|18999", "Phones|Feature Phone|1799", "Covers|Back Cover|199", "Covers|Tempered Glass|149", "Covers|Fast Charger 33W|699"]],
  footwear: ["Step Up", ["Sports", "Casual"], ["Sports|Running Shoes|1999", "Sports|Training Shoes|1599", "Sports|Sports Sandals|899", "Casual|Leather Sandals|799", "Casual|Loafers|1299", "Casual|Flip Flops|249"]],
  cosmetics: ["Glow Studio", ["Skin", "Makeup"], ["Skin|Face Wash|249", "Skin|Moisturiser|399", "Skin|Sunscreen SPF 50|449", "Makeup|Lipstick|349", "Makeup|Kajal|149", "Makeup|Compact Powder|299"]],
  furniture: ["Home Nest", ["Living", "Bedroom"], ["Living|3-Seater Sofa|18999", "Living|Coffee Table|3499", "Living|TV Unit|6999", "Bedroom|Queen Bed|15999", "Bedroom|Wardrobe|12999", "Bedroom|Study Table|4499"]],
  jewellery: ["Gold & Gems", ["Gold", "Imitation"], ["Gold|Gold Chain 22k|42000", "Gold|Gold Earrings|18500", "Gold|Gold Ring|9500", "Imitation|Bangles Set|499", "Imitation|Temple Necklace|899", "Imitation|Jhumka|349"]],
  toys: ["Toy Town", ["Play", "Learn"], ["Play|Remote Car|999", "Play|Soft Teddy|499", "Play|Building Blocks|699", "Learn|Puzzle 100 pcs|349", "Learn|Alphabet Board|299", "Learn|Colour Set|199"]],
  pharmacy: ["Care Pharmacy", ["Wellness", "Baby care"], ["Wellness|Vitamin C Tablets|180", "Wellness|Pain Relief Spray|140", "Wellness|Digital Thermometer|250", "Baby care|Baby Lotion|220", "Baby care|Diapers (M)|599", "Baby care|Baby Soap|90"]],
  books: ["Page Turner", ["Fiction", "School"], ["Fiction|Malayalam Novel|250", "Fiction|Short Stories|199", "Fiction|Poetry Collection|150", "School|Notebook Pack (6)|240", "School|Geometry Box|120", "School|Atlas|180"]],
  sports: ["Sports Arena", ["Cricket", "Fitness"], ["Cricket|Cricket Bat|1899", "Cricket|Cricket Ball|249", "Cricket|Batting Gloves|599", "Fitness|Yoga Mat|499", "Fitness|Dumbbell Set 10 kg|1299", "Fitness|Skipping Rope|149"]],
  pets: ["Happy Paws", ["Food", "Care"], ["Food|Dog Food 3 kg|899", "Food|Cat Food 1 kg|399", "Food|Bird Seed|120", "Care|Pet Shampoo|249", "Care|Dog Collar|199", "Care|Cat Litter|349"]],
  gifts: ["Gift Garden", ["Occasions", "Home decor"], ["Occasions|Gift Hamper|1299", "Occasions|Photo Frame|349", "Occasions|Greeting Card|60", "Home decor|Flower Vase|399", "Home decor|Scented Candle|249", "Home decor|Wall Clock|699"]],
  general: ["My Shop", ["Popular", "New"], ["Popular|Best Seller|499", "Popular|Combo Pack|899", "Popular|Daily Use Item|199", "New|New Arrival|599", "New|Festival Special|749", "New|Limited Offer|399"]],
};

const DEMO_SIZES = { fashion: ["S", "M", "L", "XL"], footwear: ["6", "7", "8", "9", "10"] };
const DEMO_COLORS = { fashion: ["black", "navy", "maroon"], footwear: ["black", "white"], mobile: ["black", "blue"], furniture: ["brown", "white"] };
const demoMrp = (price, i) => (i % 3 === 2 ? null : Math.ceil((price * (1.25 + (i % 3) * 0.2)) / 10) * 10);
const tile = (emoji, color) => "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${color}"/><text x="50" y="66" font-size="48" text-anchor="middle">${emoji}</text></svg>`);

function demoStore(name) {
  const [label, cats, items] = DEMO_DATA[name], t = TEMPLATES[name];
  const categories = cats.map((n, i) => ({ id: "c" + i, name: n, image_url: tile(t.icon, i % 2 ? t.accent + "55" : t.primary + "33") }));
  const products = items.map((line, i) => {
    const [cat, pname, price] = line.split("|");
    return { id: "p" + i, name: pname, price_paise: Number(price) * 100, mrp_paise: demoMrp(Number(price), i) && demoMrp(Number(price), i) * 100,
      sizes: DEMO_SIZES[name] || [], colors: DEMO_COLORS[name] || [], category_id: "c" + cats.indexOf(cat), image_url: tile(t.icon, i % 2 ? t.accent + "55" : t.primary + "33") };
  });
  const design = { template: name, sections: [
    { type: "banner", visible: true, title: label, text: t.tagline }, { type: "offer", visible: true, title: "Festival offer", text: "Free delivery on orders above ₹999" },
    { type: "products", visible: true, title: "Our products" }, { type: "about", visible: true, title: "About us", text: `Welcome to ${label}. This is a demo shop made with Buildora.` },
    { type: "contact", visible: true, title: "Contact us", text: "Call or WhatsApp us for any question." }] };
  return { shop: { name: label, category: name, theme_color: t.primary, design, whatsapp: "" }, categories, products };
}

function startDemo(name) {
  store = demoStore(name);
  document.title = store.shop.name + " (demo)";
  renderStore();
  submits.order = () => alert("This is a demo shop. Orders work on real shops.");
  document.body.insertAdjacentHTML("afterbegin", String(html`<div class="demobar"><span>Demo: ${name}</span>
    <button data-click="useTemplate" data-id="${name}">Use this template</button> <a href="${location.pathname}">Back</a></div>`));
}
clicks.useTemplate = ({ id }) => {
  try { localStorage.setItem("buildora-template", id); } catch {}
  location.href = location.pathname + "#join";
};
const chosenTemplate = () => { try { const t = localStorage.getItem("buildora-template"); return DEMO_DATA[t] ? t : ""; } catch { return ""; } };

// Called after the owner creates a shop: apply the chosen template and add sample products.
async function addSamples(shopId, name) {
  const [, cats, items] = DEMO_DATA[name];
  await db.from("shops").update({ design: { template: name }, theme_color: TEMPLATES[name].primary }).eq("id", shopId);
  const made = (await db.from("categories").insert(cats.map((n) => ({ shop_id: shopId, name: n }))).select("id,name")).data || [];
  const rows = items.map((line, i) => {
    const [cat, pname, price] = line.split("|");
    return { shop_id: shopId, name: pname, price_paise: Number(price) * 100, category_id: made.find((c) => c.name === cat)?.id || null,
      mrp_paise: demoMrp(Number(price), i) && demoMrp(Number(price), i) * 100, sizes: DEMO_SIZES[name] || [], colors: DEMO_COLORS[name] || [] };
  });
  const { error } = await db.from("products").insert(rows); // before upgrade8.sql the new columns do not exist
  if (error) await db.from("products").insert(rows.map(({ mrp_paise, sizes, colors, ...basic }) => basic));
  try { localStorage.removeItem("buildora-template"); } catch {}
}
