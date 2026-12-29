/* ========== config.js ========== */
window.Cafe = window.Cafe || {};

/* Shop identity and billing settings. Replace every [TBD_SOURCE] before real use. */
Cafe.config = Object.freeze({
  shopName: 'COZY Cafe',
  address: 'COZY Cafe, Aluva 683501',
  gstin: '59GTI43FN',
  /* Paste full https:// profile links. A blank one shows as "not added yet". */
  social: {
    // Platform home pages for now: replace each with your own profile link.
    Instagram: 'https://www.instagram.com/',
    WhatsApp: 'https://www.whatsapp.com/',   // yours: https://wa.me/91XXXXXXXXXX
    Facebook: 'https://www.facebook.com/',
    YouTube: 'https://www.youtube.com/',
  },
  maxDonation: 10000,
  currency: 'INR',
  locale: 'en-IN',
  timeZone: 'Asia/Kolkata',
  gstRate: 0.05,
  billPrefix: 'INV',
  maxQty: 99,
  placeholderImage: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%23e7eeec%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22135%22%20r%3D%2262%22%20fill%3D%22none%22%20stroke%3D%22%238aa19e%22%20stroke-width%3D%228%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22135%22%20r%3D%2236%22%20fill%3D%22none%22%20stroke%3D%22%238aa19e%22%20stroke-width%3D%225%22/%3E%3Ctext%20x%3D%22200%22%20y%3D%22245%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2222%22%20fill%3D%22%23506769%22%3ENo%20photo%3C/text%3E%3C/svg%3E",
  storage: 'localStorage',          // or 'sessionStorage' to forget the order when the tab closes
  storageKey: 'cafe-billing:v1',
});

/* ========== menu-data.js ========== */
window.Cafe = window.Cafe || {};

/*
 * The menu. Add, edit or remove items here only.
 *   id              unique and permanent (saved orders refer to it)
 *   price           rupees, before GST
 *   taxRateOverride null = use config.gstRate, or a fraction such as 0.18
 * Names and prices below are samples.
 */
Cafe.menu = [
  { id: 'puttu-kadala', name: 'Puttu and kadala curry', category: 'Kerala specials', price: 90, description: 'Steamed rice and coconut puttu with black chickpea curry.', image: 'images/puttu-kadala.svg', alt: 'Puttu with a bowl of kadala curry', taxRateOverride: null },
  { id: 'appam-stew', name: 'Appam and veg stew', category: 'Kerala specials', price: 110, description: 'Lacy appams with coconut milk stew.', image: 'images/appam-stew.svg', alt: 'Two appams with vegetable stew', taxRateOverride: null },
  { id: 'porotta-beef', name: 'Porotta and beef fry', category: 'Kerala specials', price: 170, description: 'Flaky porotta with pepper beef fry.', image: 'images/porotta-beef.svg', alt: 'Porotta with beef fry', taxRateOverride: null },
  { id: 'thalassery-biryani', name: 'Thalassery chicken biryani', category: 'Kerala specials', price: 220, description: 'Kaima rice with spiced chicken.', image: 'images/thalassery-biryani.svg', alt: 'A plate of chicken biryani', taxRateOverride: null },
  { id: 'kappa-meen', name: 'Kappa and fish curry', category: 'Kerala specials', price: 180, description: 'Boiled tapioca with red fish curry.', image: 'images/kappa-meen.svg', alt: 'Tapioca with fish curry', taxRateOverride: null },
  { id: 'pazham-pori', name: 'Pazham pori, 2 pieces', category: 'Kerala specials', price: 40, description: 'Ripe banana fritters.', image: 'images/pazham-pori.svg', alt: 'Two banana fritters', taxRateOverride: null },
  { id: 'ela-ada', name: 'Ela ada', category: 'Kerala specials', price: 45, description: 'Rice parcel with coconut and jaggery, steamed in banana leaf.', image: 'images/ela-ada.svg', alt: 'Ela ada on a leaf', taxRateOverride: null },
  { id: 'unniyappam', name: 'Unniyappam, 5 pieces', category: 'Kerala specials', price: 50, description: 'Sweet rice and banana bites.', image: 'images/unniyappam.svg', alt: 'Five unniyappams on a leaf', taxRateOverride: null },
  { id: 'sulaimani', name: 'Sulaimani tea', category: 'Kerala specials', price: 25, description: 'Black tea with lemon and spices.', image: 'images/sulaimani.svg', alt: 'A glass of lemon black tea', taxRateOverride: null },
  { id: 'masala-chai', name: 'Masala chai', category: 'Hot drinks', price: 30, description: 'Ginger and cardamom, brewed with milk.', image: 'images/masala-chai.svg', alt: 'A glass of masala chai', taxRateOverride: null },
  { id: 'filter-coffee', name: 'Filter coffee', category: 'Hot drinks', price: 40, description: 'South Indian decoction with frothed milk.', image: 'images/filter-coffee.svg', alt: 'Filter coffee in a steel tumbler', taxRateOverride: null },
  { id: 'cold-coffee', name: 'Cold coffee', category: 'Cold drinks', price: 110, description: 'Blended with milk and ice.', image: 'images/cold-coffee.svg', alt: 'A tall glass of cold coffee', taxRateOverride: null },
  { id: 'lime-soda', name: 'Fresh lime soda', category: 'Cold drinks', price: 70, description: 'Sweet, salted or mixed.', image: 'images/lime-soda.svg', alt: 'A glass of lime soda with a lime slice', taxRateOverride: null },
  { id: 'samosa', name: 'Samosa, 2 pieces', category: 'Snacks', price: 50, description: 'Spiced potato filling, served with chutney.', image: 'images/samosa.svg', alt: 'Two samosas with green chutney', taxRateOverride: null },
  { id: 'veg-sandwich', name: 'Grilled veg sandwich', category: 'Snacks', price: 120, description: 'Cucumber, tomato, capsicum and cheese.', image: 'images/veg-sandwich.svg', alt: 'A grilled sandwich cut into triangles', taxRateOverride: null },
  { id: 'masala-dosa', name: 'Masala dosa', category: 'Meals', price: 140, description: 'Potato masala, sambar and coconut chutney.', image: 'images/masala-dosa.svg', alt: 'A rolled masala dosa with two chutneys', taxRateOverride: null },
  { id: 'idli-sambar', name: 'Idli sambar', category: 'Meals', price: 80, description: 'Three steamed idlis with sambar.', image: 'images/idli-sambar.svg', alt: 'Three idlis beside a bowl of sambar', taxRateOverride: null },
  { id: 'brownie', name: 'Chocolate brownie', category: 'Desserts', price: 130, description: 'Served warm.', image: 'images/brownie.svg', alt: 'A square chocolate brownie', taxRateOverride: null },
];

/*
 * "Build your plate": any base with any curry. Price = base + curry (sample prices, before GST).
 * Cafe.catalog is everything that can be billed: menu items plus every combination.
 */
Cafe.plate = {
  bases: [
    { id: 'puttu', name: 'Puttu', price: 40 },
    { id: 'appam', name: 'Appam (2)', price: 40 },
    { id: 'porotta', name: 'Porotta (2)', price: 40 },
    { id: 'idiyappam', name: 'Idiyappam (3)', price: 40 },
    { id: 'chapati', name: 'Chapati (2)', price: 35 },
    { id: 'kappa', name: 'Kappa', price: 60 },
  ],
  curries: [
    { id: 'kadala', name: 'Kadala curry', price: 50 },
    { id: 'veg-stew', name: 'Veg stew', price: 70 },
    { id: 'green-peas', name: 'Green peas curry', price: 50 },
    { id: 'egg-roast', name: 'Egg roast', price: 60 },
    { id: 'chicken-curry', name: 'Chicken curry', price: 120 },
    { id: 'beef-curry', name: 'Beef curry', price: 130 },
    { id: 'fish-curry', name: 'Fish curry', price: 120 },
  ],
};
Cafe.plateId = (base, curry) => `plate:${base}+${curry}`;
Cafe.catalog = Cafe.menu.concat(Cafe.plate.bases.flatMap((base) => Cafe.plate.curries.map((curry) => ({
  id: Cafe.plateId(base.id, curry.id),
  name: `${base.name} with ${curry.name}`,
  price: base.price + curry.price,
  taxRateOverride: null,
}))));

/* ========== pictures ========== */
/* Built-in illustrations, so no images folder is needed. To use a real photo,
   set that dish's image to your file, e.g. image: 'photos/appam.jpg'. */
Cafe.images = {
  "images/appam-stew.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%235b2bbf%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22128%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22128%22%20fill%3D%22%23fbfaf7%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22108%22%20fill%3D%22none%22%20stroke%3D%22%23dfe4e1%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%22160%22%20cy%3D%22120%22%20r%3D%2256%22%20fill%3D%22%23e3b86b%22%20/%3E%3Ccircle%20cx%3D%22160%22%20cy%3D%22120%22%20r%3D%2246%22%20fill%3D%22%23f7ecd2%22%20/%3E%3Ccircle%20cx%3D%22160%22%20cy%3D%22120%22%20r%3D%2228%22%20fill%3D%22%23fffdf4%22%20/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22185%22%20r%3D%2256%22%20fill%3D%22%23e3b86b%22%20/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22185%22%20r%3D%2246%22%20fill%3D%22%23f7ecd2%22%20/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22185%22%20r%3D%2228%22%20fill%3D%22%23fffdf4%22%20/%3E%3Ccircle%20cx%3D%22258%22%20cy%3D%22171%22%20r%3D%2252%22%20fill%3D%22%2300000022%22%20/%3E%3Ccircle%20cx%3D%22258%22%20cy%3D%22165%22%20r%3D%2252%22%20fill%3D%22%23e8edec%22%20/%3E%3Ccircle%20cx%3D%22258%22%20cy%3D%22165%22%20r%3D%2242%22%20fill%3D%22%23f3e7bf%22%20/%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22157%22%20r%3D%229%22%20fill%3D%22%23e0782f%22%20/%3E%3Ccircle%20cx%3D%22272%22%20cy%3D%22149%22%20r%3D%228%22%20fill%3D%22%23e0782f%22%20/%3E%3Ccircle%20cx%3D%22264%22%20cy%3D%22179%22%20r%3D%2210%22%20fill%3D%22%23e0782f%22%20/%3E%3Ccircle%20cx%3D%22246%22%20cy%3D%22183%22%20r%3D%226%22%20fill%3D%22%23e0782f%22%20/%3E%3Ccircle%20cx%3D%22280%22%20cy%3D%22173%22%20r%3D%226%22%20fill%3D%22%23e0782f%22%20/%3E%3C/svg%3E",
  "images/brownie.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%23c9546a%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22128%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22128%22%20fill%3D%22%23fbfaf7%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22108%22%20fill%3D%22none%22%20stroke%3D%22%23dfe4e1%22%20stroke-width%3D%223%22/%3E%3Cg%20transform%3D%22rotate%2814%20200%20150%29%22%3E%3Crect%20x%3D%22135%22%20y%3D%2292%22%20width%3D%22130%22%20height%3D%22130%22%20rx%3D%2214%22%20fill%3D%22%233a2017%22/%3E%3Crect%20x%3D%22135%22%20y%3D%2284%22%20width%3D%22130%22%20height%3D%22126%22%20rx%3D%2214%22%20fill%3D%22%235a3222%22/%3E%3Cpath%20d%3D%22M148%20120q30-30%2055%200t50-5M150%20170q25%2020%2050-5t50%208%22%20fill%3D%22none%22%20stroke%3D%22%232c170f%22%20stroke-width%3D%2211%22%20stroke-linecap%3D%22round%22/%3E%3C/g%3E%3Ccircle%20cx%3D%22182%22%20cy%3D%22135%22%20r%3D%226%22%20fill%3D%22%23d9b27c%22%20/%3E%3Ccircle%20cx%3D%22226%22%20cy%3D%22166%22%20r%3D%227%22%20fill%3D%22%23d9b27c%22%20/%3E%3C/svg%3E",
  "images/cold-coffee.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%23f4b223%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22112%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22112%22%20fill%3D%22%23f3f8f7%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%2292%22%20fill%3D%22%2300000022%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%2286%22%20fill%3D%22%239b6a45%22%20/%3E%3Ccircle%20cx%3D%22178%22%20cy%3D%22135%22%20r%3D%2234%22%20fill%3D%22%23f6ead8%22%20/%3E%3Ccircle%20cx%3D%22215%22%20cy%3D%22150%22%20r%3D%2227%22%20fill%3D%22%23efdcc0%22%20/%3E%3Crect%20x%3D%22222%22%20y%3D%2240%22%20width%3D%2218%22%20height%3D%22115%22%20rx%3D%229%22%20fill%3D%22%230d5c5f%22%20transform%3D%22rotate%2835%20231%2097%29%22/%3E%3C/svg%3E",
  "images/ela-ada.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%23f4b223%22/%3E%3Cg%20transform%3D%22rotate%28-8%20200%20150%29%22%3E%3Crect%20x%3D%2255%22%20y%3D%2255%22%20width%3D%22290%22%20height%3D%22190%22%20rx%3D%2270%22%20fill%3D%22%233f8f3a%22/%3E%3Cpath%20d%3D%22M62%20150H338%22%20stroke%3D%22%238cc46a%22%20stroke-width%3D%225%22/%3E%3Cpath%20d%3D%22M110%20150l40-70M170%20150l40-80M230%20150l40-75M110%20150l40%2070M170%20150l40%2080M230%20150l40%2075%22%20stroke%3D%22%235aa94a%22%20stroke-width%3D%223%22/%3E%3C/g%3E%3Cpath%20d%3D%22M110%20190L200%2080L290%20190Q200%20225%20110%20190z%22%20fill%3D%22%232f7a34%22%20/%3E%3Cpath%20d%3D%22M140%20180L200%20105L260%20180Q200%20202%20140%20180z%22%20fill%3D%22%23fbf4e2%22%20/%3E%3Cpath%20d%3D%22M175%20165q25-22%2050%200q-25%2016-50%200z%22%20fill%3D%22%238a4b1f%22%20/%3E%3C/svg%3E",
  "images/filter-coffee.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%238c3b2a%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22135%22%20fill%3D%22%23aab4b6%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22122%22%20fill%3D%22%23cfd7d8%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22112%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22112%22%20fill%3D%22%23e8eded%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%2292%22%20fill%3D%22%2300000022%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%2286%22%20fill%3D%22%237a4a2a%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%2262%22%20fill%3D%22%23c99a68%22%20/%3E%3Ccircle%20cx%3D%22182%22%20cy%3D%22135%22%20r%3D%229%22%20fill%3D%22%23e6c79d%22%20/%3E%3Ccircle%20cx%3D%22214%22%20cy%3D%22162%22%20r%3D%226%22%20fill%3D%22%23e6c79d%22%20/%3E%3Ccircle%20cx%3D%22208%22%20cy%3D%22132%22%20r%3D%224%22%20fill%3D%22%23e6c79d%22%20/%3E%3C/svg%3E",
  "images/idli-sambar.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%23b5622b%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22128%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22128%22%20fill%3D%22%23fbfaf7%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22108%22%20fill%3D%22none%22%20stroke%3D%22%23dfe4e1%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22113%22%20r%3D%2242%22%20fill%3D%22%23d9d5c8%22%20/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22108%22%20r%3D%2242%22%20fill%3D%22%23fffdf4%22%20/%3E%3Ccircle%20cx%3D%22128%22%20cy%3D%22193%22%20r%3D%2242%22%20fill%3D%22%23d9d5c8%22%20/%3E%3Ccircle%20cx%3D%22128%22%20cy%3D%22188%22%20r%3D%2242%22%20fill%3D%22%23fffdf4%22%20/%3E%3Ccircle%20cx%3D%22212%22%20cy%3D%22195%22%20r%3D%2242%22%20fill%3D%22%23d9d5c8%22%20/%3E%3Ccircle%20cx%3D%22212%22%20cy%3D%22190%22%20r%3D%2242%22%20fill%3D%22%23fffdf4%22%20/%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22115%22%20r%3D%2252%22%20fill%3D%22%23cfd7d8%22%20/%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22115%22%20r%3D%2243%22%20fill%3D%22%23c9691f%22%20/%3E%3Ccircle%20cx%3D%22245%22%20cy%3D%22105%22%20r%3D%228%22%20fill%3D%22%23e0a03a%22%20/%3E%3Ccircle%20cx%3D%22275%22%20cy%3D%22125%22%20r%3D%227%22%20fill%3D%22%237d8b3a%22%20/%3E%3Ccircle%20cx%3D%22268%22%20cy%3D%2296%22%20r%3D%226%22%20fill%3D%22%23b4392b%22%20/%3E%3C/svg%3E",
  "images/kappa-meen.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%232d6a8a%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22128%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22128%22%20fill%3D%22%23fbfaf7%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22108%22%20fill%3D%22none%22%20stroke%3D%22%23dfe4e1%22%20stroke-width%3D%223%22/%3E%3Crect%20x%3D%22112%22%20y%3D%22105%22%20width%3D%2246%22%20height%3D%2240%22%20rx%3D%2212%22%20fill%3D%22%23f4dd8c%22%20transform%3D%22rotate%2815%20135%20125%29%22/%3E%3Crect%20x%3D%22150%22%20y%3D%2280%22%20width%3D%2246%22%20height%3D%2240%22%20rx%3D%2212%22%20fill%3D%22%23f4dd8c%22%20transform%3D%22rotate%28-10%20173%20100%29%22/%3E%3Crect%20x%3D%22108%22%20y%3D%22155%22%20width%3D%2246%22%20height%3D%2240%22%20rx%3D%2212%22%20fill%3D%22%23f4dd8c%22%20transform%3D%22rotate%28-20%20131%20175%29%22/%3E%3Crect%20x%3D%22155%22%20y%3D%22132%22%20width%3D%2246%22%20height%3D%2240%22%20rx%3D%2212%22%20fill%3D%22%23f4dd8c%22%20transform%3D%22rotate%288%20178%20152%29%22/%3E%3Ccircle%20cx%3D%22248%22%20cy%3D%22181%22%20r%3D%2262%22%20fill%3D%22%2300000022%22%20/%3E%3Ccircle%20cx%3D%22248%22%20cy%3D%22175%22%20r%3D%2262%22%20fill%3D%22%23e8edec%22%20/%3E%3Ccircle%20cx%3D%22248%22%20cy%3D%22175%22%20r%3D%2252%22%20fill%3D%22%23b3321c%22%20/%3E%3Ccircle%20cx%3D%22228%22%20cy%3D%22195%22%20r%3D%226%22%20fill%3D%22%233f8f3a%22%20/%3E%3Ccircle%20cx%3D%22268%22%20cy%3D%22153%22%20r%3D%226%22%20fill%3D%22%233f8f3a%22%20/%3E%3Cpath%20d%3D%22M215%20175q30-30%2060%200q-30%2030-60%200zM272%20175l20-16v32z%22%20fill%3D%22%23e8c9a0%22%20/%3E%3C/svg%3E",
  "images/lime-soda.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%232d6a8a%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22112%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22112%22%20fill%3D%22%23eaf6f6%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%2292%22%20fill%3D%22%2300000022%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%2286%22%20fill%3D%22%23cfe6a8%22%20/%3E%3Cg%20fill%3D%22%23ffffffaa%22%3E%3Crect%20x%3D%22150%22%20y%3D%22130%22%20width%3D%2242%22%20height%3D%2242%22%20rx%3D%228%22%20transform%3D%22rotate%2818%20171%20151%29%22/%3E%3Crect%20x%3D%22205%22%20y%3D%22160%22%20width%3D%2238%22%20height%3D%2238%22%20rx%3D%228%22%20transform%3D%22rotate%28-20%20224%20179%29%22/%3E%3C/g%3E%3Ccircle%20cx%3D%22228%22%20cy%3D%22112%22%20r%3D%2238%22%20fill%3D%22%236f9e2f%22%20/%3E%3Ccircle%20cx%3D%22228%22%20cy%3D%22112%22%20r%3D%2231%22%20fill%3D%22%23e4f0a8%22%20/%3E%3Cpath%20d%3D%22M228%2081v62M197%20112h62M206%2090l44%2044M250%2090l-44%2044%22%20fill%3D%22none%22%20stroke%3D%22%23fbfde9%22%20stroke-width%3D%224%22/%3E%3C/svg%3E",
  "images/masala-chai.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%230d5c5f%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22135%22%20fill%3D%22%23f4b223%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22112%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22112%22%20fill%3D%22%23eef4f2%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%2292%22%20fill%3D%22%2300000022%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%2286%22%20fill%3D%22%23b9773f%22%20/%3E%3Ccircle%20cx%3D%22172%22%20cy%3D%22128%22%20r%3D%2214%22%20fill%3D%22%23d9a874%22%20/%3E%3Ccircle%20cx%3D%22192%22%20cy%3D%22116%22%20r%3D%227%22%20fill%3D%22%23d9a874%22%20/%3E%3Cpath%20d%3D%22M215%20165q22-18%2040%200q-18%2022-40%200z%22%20fill%3D%22%237d8b3a%22%20/%3E%3C/svg%3E",
  "images/masala-dosa.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%231f4f59%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22140%22%20fill%3D%22%23aab4b6%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22130%22%20fill%3D%22%23d9e0e0%22%20/%3E%3Cg%20transform%3D%22rotate%28-22%20190%20165%29%22%3E%3Crect%20x%3D%2255%22%20y%3D%22132%22%20width%3D%22275%22%20height%3D%2272%22%20rx%3D%2236%22%20fill%3D%22%23cd8327%22/%3E%3Cpath%20d%3D%22M85%20148H295M75%20168H310M95%20188H285%22%20stroke%3D%22%23e8ad52%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22/%3E%3C/g%3E%3Ccircle%20cx%3D%22130%22%20cy%3D%2290%22%20r%3D%2236%22%20fill%3D%22%23eef2f0%22%20/%3E%3Ccircle%20cx%3D%22130%22%20cy%3D%2290%22%20r%3D%2227%22%20fill%3D%22%23f7f4e4%22%20/%3E%3Ccircle%20cx%3D%22122%22%20cy%3D%2284%22%20r%3D%224%22%20fill%3D%22%233f6b2f%22%20/%3E%3Ccircle%20cx%3D%22140%22%20cy%3D%2297%22%20r%3D%223%22%20fill%3D%22%233f6b2f%22%20/%3E%3Ccircle%20cx%3D%22215%22%20cy%3D%2270%22%20r%3D%2232%22%20fill%3D%22%23eef2f0%22%20/%3E%3Ccircle%20cx%3D%22215%22%20cy%3D%2270%22%20r%3D%2224%22%20fill%3D%22%23c8452f%22%20/%3E%3C/svg%3E",
  "images/pazham-pori.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%233c1a8a%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22128%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22128%22%20fill%3D%22%23fbfaf7%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22108%22%20fill%3D%22none%22%20stroke%3D%22%23dfe4e1%22%20stroke-width%3D%223%22/%3E%3Cg%20transform%3D%22rotate%28-18%20195%20120%29%22%3E%3Crect%20x%3D%22115%22%20y%3D%2296%22%20width%3D%22160%22%20height%3D%2248%22%20rx%3D%2224%22%20fill%3D%22%23e59b1f%22/%3E%3Cpath%20d%3D%22M140%20114Q195%20132%20250%20114%22%20fill%3D%22none%22%20stroke%3D%22%23f9c94a%22%20stroke-width%3D%229%22%20stroke-linecap%3D%22round%22/%3E%3C/g%3E%3Cg%20transform%3D%22rotate%28-18%20205%20182%29%22%3E%3Crect%20x%3D%22125%22%20y%3D%22158%22%20width%3D%22160%22%20height%3D%2248%22%20rx%3D%2224%22%20fill%3D%22%23e59b1f%22/%3E%3Cpath%20d%3D%22M150%20176Q205%20194%20260%20176%22%20fill%3D%22none%22%20stroke%3D%22%23f9c94a%22%20stroke-width%3D%229%22%20stroke-linecap%3D%22round%22/%3E%3C/g%3E%3C/svg%3E",
  "images/porotta-beef.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%23a81f57%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22128%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22128%22%20fill%3D%22%23fbfaf7%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22108%22%20fill%3D%22none%22%20stroke%3D%22%23dfe4e1%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%22152%22%20cy%3D%22130%22%20r%3D%2258%22%20fill%3D%22%23d9a353%22%20/%3E%3Ccircle%20cx%3D%22152%22%20cy%3D%22130%22%20r%3D%2244%22%20fill%3D%22none%22%20stroke%3D%22%23f3d596%22%20stroke-width%3D%225%22%20stroke-dasharray%3D%2240%208%22/%3E%3Ccircle%20cx%3D%22152%22%20cy%3D%22130%22%20r%3D%2230%22%20fill%3D%22none%22%20stroke%3D%22%23f3d596%22%20stroke-width%3D%225%22%20stroke-dasharray%3D%2240%208%22/%3E%3Ccircle%20cx%3D%22152%22%20cy%3D%22130%22%20r%3D%2216%22%20fill%3D%22none%22%20stroke%3D%22%23f3d596%22%20stroke-width%3D%225%22%20stroke-dasharray%3D%2240%208%22/%3E%3Ccircle%20cx%3D%22248%22%20cy%3D%22184%22%20r%3D%2262%22%20fill%3D%22%2300000022%22%20/%3E%3Ccircle%20cx%3D%22248%22%20cy%3D%22178%22%20r%3D%2262%22%20fill%3D%22%23e8edec%22%20/%3E%3Ccircle%20cx%3D%22248%22%20cy%3D%22178%22%20r%3D%2252%22%20fill%3D%22%234a1f12%22%20/%3E%3Ccircle%20cx%3D%22230%22%20cy%3D%22170%22%20r%3D%229%22%20fill%3D%22%237b3b1f%22%20/%3E%3Ccircle%20cx%3D%22262%22%20cy%3D%22162%22%20r%3D%228%22%20fill%3D%22%237b3b1f%22%20/%3E%3Ccircle%20cx%3D%22254%22%20cy%3D%22192%22%20r%3D%2210%22%20fill%3D%22%237b3b1f%22%20/%3E%3Ccircle%20cx%3D%22236%22%20cy%3D%22196%22%20r%3D%226%22%20fill%3D%22%237b3b1f%22%20/%3E%3Ccircle%20cx%3D%22270%22%20cy%3D%22186%22%20r%3D%226%22%20fill%3D%22%237b3b1f%22%20/%3E%3Ccircle%20cx%3D%22218%22%20cy%3D%22182%22%20r%3D%227%22%20fill%3D%22%237b3b1f%22%20/%3E%3Ccircle%20cx%3D%22248%22%20cy%3D%22150%22%20r%3D%227%22%20fill%3D%22%237b3b1f%22%20/%3E%3Ccircle%20cx%3D%22232%22%20cy%3D%22160%22%20r%3D%225%22%20fill%3D%22%233f8f3a%22%20/%3E%3Ccircle%20cx%3D%22268%22%20cy%3D%22196%22%20r%3D%225%22%20fill%3D%22%233f8f3a%22%20/%3E%3C/svg%3E",
  "images/puttu-kadala.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%231d6b57%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22128%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22128%22%20fill%3D%22%23fbfaf7%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22108%22%20fill%3D%22none%22%20stroke%3D%22%23dfe4e1%22%20stroke-width%3D%223%22/%3E%3Cg%20transform%3D%22rotate%28-20%20170%20120%29%22%3E%3Crect%20x%3D%22105%22%20y%3D%2295%22%20width%3D%22130%22%20height%3D%2250%22%20rx%3D%2214%22%20fill%3D%22%23fffdf4%22/%3E%3Crect%20x%3D%22108%22%20y%3D%2295%22%20width%3D%229%22%20height%3D%2250%22%20fill%3D%22%23e7dcc0%22/%3E%3Crect%20x%3D%22150%22%20y%3D%2295%22%20width%3D%229%22%20height%3D%2250%22%20fill%3D%22%23e7dcc0%22/%3E%3Crect%20x%3D%22192%22%20y%3D%2295%22%20width%3D%229%22%20height%3D%2250%22%20fill%3D%22%23e7dcc0%22/%3E%3Crect%20x%3D%22223%22%20y%3D%2295%22%20width%3D%229%22%20height%3D%2250%22%20fill%3D%22%23e7dcc0%22/%3E%3C/g%3E%3Ccircle%20cx%3D%22225%22%20cy%3D%22196%22%20r%3D%2256%22%20fill%3D%22%2300000022%22%20/%3E%3Ccircle%20cx%3D%22225%22%20cy%3D%22190%22%20r%3D%2256%22%20fill%3D%22%23e8edec%22%20/%3E%3Ccircle%20cx%3D%22225%22%20cy%3D%22190%22%20r%3D%2246%22%20fill%3D%22%236b3418%22%20/%3E%3Ccircle%20cx%3D%22207%22%20cy%3D%22182%22%20r%3D%229%22%20fill%3D%22%23c08a4a%22%20/%3E%3Ccircle%20cx%3D%22239%22%20cy%3D%22174%22%20r%3D%228%22%20fill%3D%22%23c08a4a%22%20/%3E%3Ccircle%20cx%3D%22231%22%20cy%3D%22204%22%20r%3D%2210%22%20fill%3D%22%23c08a4a%22%20/%3E%3Ccircle%20cx%3D%22213%22%20cy%3D%22208%22%20r%3D%226%22%20fill%3D%22%23c08a4a%22%20/%3E%3Ccircle%20cx%3D%22247%22%20cy%3D%22198%22%20r%3D%226%22%20fill%3D%22%23c08a4a%22%20/%3E%3C/svg%3E",
  "images/samosa.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%237a2e3a%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22128%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22128%22%20fill%3D%22%23fbfaf7%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22108%22%20fill%3D%22none%22%20stroke%3D%22%23dfe4e1%22%20stroke-width%3D%223%22/%3E%3Cpath%20d%3D%22M100%20185L165%2075Q175%2068%20182%2080L222%20178Q225%20190%20210%20192L112%20198Q96%20198%20100%20185z%22%20fill%3D%22%23d8973c%22%20/%3E%3Cpath%20d%3D%22M175%20205L245%20108Q256%20100%20262%20112L296%20205Q298%20216%20284%20217L188%20222Q170%20220%20175%20205z%22%20fill%3D%22%23c9822e%22%20/%3E%3Cpath%20d%3D%22M118%20180L168%2098M195%20205L250%20132%22%20fill%3D%22none%22%20stroke%3D%22%23eab866%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22/%3E%3Ccircle%20cx%3D%22245%22%20cy%3D%2285%22%20r%3D%2230%22%20fill%3D%22%23e8ecea%22%20/%3E%3Ccircle%20cx%3D%22245%22%20cy%3D%2285%22%20r%3D%2223%22%20fill%3D%22%234f7d2e%22%20/%3E%3C/svg%3E",
  "images/sulaimani.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%23d12e6f%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22135%22%20fill%3D%22%23ffb627%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22112%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22112%22%20fill%3D%22%23f6fbfa%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%2292%22%20fill%3D%22%2300000022%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%2286%22%20fill%3D%22%23a83a12%22%20/%3E%3Ccircle%20cx%3D%22232%22%20cy%3D%22118%22%20r%3D%2230%22%20fill%3D%22%23f4e04d%22%20/%3E%3Ccircle%20cx%3D%22232%22%20cy%3D%22118%22%20r%3D%2223%22%20fill%3D%22%23fdf3a0%22%20/%3E%3Cpath%20d%3D%22M165%20170q20-30%2045-15q-15%2030-45%2015z%22%20fill%3D%22%233f8f3a%22%20/%3E%3C/svg%3E",
  "images/thalassery-biryani.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%23e0782f%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22128%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22128%22%20fill%3D%22%23fbfaf7%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22108%22%20fill%3D%22none%22%20stroke%3D%22%23dfe4e1%22%20stroke-width%3D%223%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%2282%22%20fill%3D%22%23f3d77a%22%20/%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22130%22%20rx%3D%229%22%20ry%3D%223%22%20fill%3D%22%23fff6d0%22%20transform%3D%22rotate%28150%20150%20130%29%22/%3E%3Cellipse%20cx%3D%22170%22%20cy%3D%22105%22%20rx%3D%229%22%20ry%3D%223%22%20fill%3D%22%23fff6d0%22%20transform%3D%22rotate%28170%20170%20105%29%22/%3E%3Cellipse%20cx%3D%22215%22%20cy%3D%22100%22%20rx%3D%229%22%20ry%3D%223%22%20fill%3D%22%23fff6d0%22%20transform%3D%22rotate%28215%20215%20100%29%22/%3E%3Cellipse%20cx%3D%22250%22%20cy%3D%22135%22%20rx%3D%229%22%20ry%3D%223%22%20fill%3D%22%23fff6d0%22%20transform%3D%22rotate%28250%20250%20135%29%22/%3E%3Cellipse%20cx%3D%22245%22%20cy%3D%22180%22%20rx%3D%229%22%20ry%3D%223%22%20fill%3D%22%23fff6d0%22%20transform%3D%22rotate%28245%20245%20180%29%22/%3E%3Cellipse%20cx%3D%22205%22%20cy%3D%22205%22%20rx%3D%229%22%20ry%3D%223%22%20fill%3D%22%23fff6d0%22%20transform%3D%22rotate%28205%20205%20205%29%22/%3E%3Cellipse%20cx%3D%22160%22%20cy%3D%22190%22%20rx%3D%229%22%20ry%3D%223%22%20fill%3D%22%23fff6d0%22%20transform%3D%22rotate%28160%20160%20190%29%22/%3E%3Cellipse%20cx%3D%22140%22%20cy%3D%22160%22%20rx%3D%229%22%20ry%3D%223%22%20fill%3D%22%23fff6d0%22%20transform%3D%22rotate%28140%20140%20160%29%22/%3E%3Cellipse%20cx%3D%22190%22%20cy%3D%22175%22%20rx%3D%229%22%20ry%3D%223%22%20fill%3D%22%23fff6d0%22%20transform%3D%22rotate%28190%20190%20175%29%22/%3E%3Cellipse%20cx%3D%22230%22%20cy%3D%22155%22%20rx%3D%229%22%20ry%3D%223%22%20fill%3D%22%23fff6d0%22%20transform%3D%22rotate%28230%20230%20155%29%22/%3E%3Cpath%20d%3D%22M170%20130q35-25%2060%205t-5%2050q-35%2022-60-8t5-47z%22%20fill%3D%22%23a8531f%22%20/%3E%3Ccircle%20cx%3D%22160%22%20cy%3D%22115%22%20r%3D%229%22%20fill%3D%22%237d3b16%22%20/%3E%3Ccircle%20cx%3D%22252%22%20cy%3D%22165%22%20r%3D%228%22%20fill%3D%22%233f8f3a%22%20/%3E%3C/svg%3E",
  "images/unniyappam.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%230d5c5f%22/%3E%3Cg%20transform%3D%22rotate%28-8%20200%20150%29%22%3E%3Crect%20x%3D%2255%22%20y%3D%2255%22%20width%3D%22290%22%20height%3D%22190%22%20rx%3D%2270%22%20fill%3D%22%233f8f3a%22/%3E%3Cpath%20d%3D%22M62%20150H338%22%20stroke%3D%22%238cc46a%22%20stroke-width%3D%225%22/%3E%3Cpath%20d%3D%22M110%20150l40-70M170%20150l40-80M230%20150l40-75M110%20150l40%2070M170%20150l40%2080M230%20150l40%2075%22%20stroke%3D%22%235aa94a%22%20stroke-width%3D%223%22/%3E%3C/g%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22125%22%20r%3D%2236%22%20fill%3D%22%2300000030%22%20/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22120%22%20r%3D%2236%22%20fill%3D%22%237a3b14%22%20/%3E%3Ccircle%20cx%3D%22144%22%20cy%3D%22112%22%20r%3D%2220%22%20fill%3D%22%23a85a22%22%20/%3E%3Ccircle%20cx%3D%22228%22%20cy%3D%22117%22%20r%3D%2236%22%20fill%3D%22%2300000030%22%20/%3E%3Ccircle%20cx%3D%22228%22%20cy%3D%22112%22%20r%3D%2236%22%20fill%3D%22%237a3b14%22%20/%3E%3Ccircle%20cx%3D%22222%22%20cy%3D%22104%22%20r%3D%2220%22%20fill%3D%22%23a85a22%22%20/%3E%3Ccircle%20cx%3D%22125%22%20cy%3D%22190%22%20r%3D%2236%22%20fill%3D%22%2300000030%22%20/%3E%3Ccircle%20cx%3D%22125%22%20cy%3D%22185%22%20r%3D%2236%22%20fill%3D%22%237a3b14%22%20/%3E%3Ccircle%20cx%3D%22119%22%20cy%3D%22177%22%20r%3D%2220%22%20fill%3D%22%23a85a22%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22187%22%20r%3D%2236%22%20fill%3D%22%2300000030%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22182%22%20r%3D%2236%22%20fill%3D%22%237a3b14%22%20/%3E%3Ccircle%20cx%3D%22194%22%20cy%3D%22174%22%20r%3D%2220%22%20fill%3D%22%23a85a22%22%20/%3E%3Ccircle%20cx%3D%22272%22%20cy%3D%22175%22%20r%3D%2236%22%20fill%3D%22%2300000030%22%20/%3E%3Ccircle%20cx%3D%22272%22%20cy%3D%22170%22%20r%3D%2236%22%20fill%3D%22%237a3b14%22%20/%3E%3Ccircle%20cx%3D%22266%22%20cy%3D%22162%22%20r%3D%2220%22%20fill%3D%22%23a85a22%22%20/%3E%3C/svg%3E",
  "images/veg-sandwich.svg": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20width%3D%22400%22%20height%3D%22300%22%20fill%3D%22%233f6b4f%22/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22158%22%20r%3D%22128%22%20fill%3D%22%2300000018%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22128%22%20fill%3D%22%23fbfaf7%22%20/%3E%3Ccircle%20cx%3D%22200%22%20cy%3D%22150%22%20r%3D%22108%22%20fill%3D%22none%22%20stroke%3D%22%23dfe4e1%22%20stroke-width%3D%223%22/%3E%3Cg%20transform%3D%22translate%28102%2072%29%22%3E%3Cpath%20d%3D%22M0%200H140L0%20140z%22%20fill%3D%22%23d9a353%22%20/%3E%3Cpath%20d%3D%22M10%2010H116L10%20116z%22%20fill%3D%22%23f1cd85%22%20/%3E%3Cpath%20d%3D%22M28%2035L85%2030M28%2060L62%2055%22%20fill%3D%22none%22%20stroke%3D%22%23a9682a%22%20stroke-width%3D%228%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M140%200L0%20140l8%206L148%206z%22%20fill%3D%22%236fa23c%22%20/%3E%3Cpath%20d%3D%22M148%206L8%20146l6%206L154%2012z%22%20fill%3D%22%23d4463a%22%20/%3E%3C/g%3E%3Cg%20transform%3D%22translate%28304%20238%29%20rotate%28180%29%22%3E%3Cpath%20d%3D%22M0%200H140L0%20140z%22%20fill%3D%22%23d9a353%22%20/%3E%3Cpath%20d%3D%22M10%2010H116L10%20116z%22%20fill%3D%22%23f1cd85%22%20/%3E%3Cpath%20d%3D%22M28%2035L85%2030M28%2060L62%2055%22%20fill%3D%22none%22%20stroke%3D%22%23a9682a%22%20stroke-width%3D%228%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M140%200L0%20140l8%206L148%206z%22%20fill%3D%22%236fa23c%22%20/%3E%3Cpath%20d%3D%22M148%206L8%20146l6%206L154%2012z%22%20fill%3D%22%23d4463a%22%20/%3E%3C/g%3E%3C/svg%3E"
};
Cafe.menu.forEach((item) => { item.image = Cafe.images[item.image] || item.image; });

/* ========== billing-engine.js ========== */
window.Cafe = window.Cafe || {};

/* Pure billing logic. All sums are done in integer paise to avoid float drift. */
Cafe.billing = (() => {
  const toPaise = (rupees) => Math.round(rupees * 100);
  const toRupees = (paise) => paise / 100;

  function money(value) {
    const { locale, currency } = Cafe.config;
    return new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 2 }).format(value);
  }

  const percent = (rate) => `${+(rate * 100).toFixed(2)}%`;

  /* lines: [{id, qty}]. Items no longer on the menu are ignored. */
  function calculate(lines, menu = Cafe.catalog, defaultRate = Cafe.config.gstRate) {
    const byId = new Map(menu.map((item) => [item.id, item]));
    const taxableByRate = new Map();
    const rows = [];
    let subtotal = 0;

    for (const { id, qty } of lines) {
      const item = byId.get(id);
      if (!item || qty <= 0) continue;
      const rate = item.taxRateOverride ?? defaultRate;
      const amount = toPaise(item.price) * qty;
      subtotal += amount;
      taxableByRate.set(rate, (taxableByRate.get(rate) || 0) + amount);
      rows.push({ id, name: item.name, qty, rate: item.price, taxRate: rate, amount: toRupees(amount) });
    }

    // GST is rounded once per rate (not per line), half up to the nearest paisa.
    let tax = 0;
    const taxes = [...taxableByRate].map(([rate, taxable]) => {
      const paise = Math.round(Number((taxable * rate).toFixed(6)));
      tax += paise;
      return { rate, label: `GST (${percent(rate)})`, amount: toRupees(paise) };
    });
    if (!taxes.length) taxes.push({ rate: defaultRate, label: `GST (${percent(defaultRate)})`, amount: 0 });

    return {
      rows,
      itemCount: rows.reduce((n, row) => n + row.qty, 0),
      subtotal: toRupees(subtotal),
      taxes,
      tax: toRupees(tax),
      total: toRupees(subtotal + tax),
    };
  }

  const dateKey = (date) =>
    new Intl.DateTimeFormat('en-CA', { timeZone: Cafe.config.timeZone }).format(date).replaceAll('-', '');

  const formatTimestamp = (iso) =>
    new Intl.DateTimeFormat(Cafe.config.locale, {
      timeZone: Cafe.config.timeZone, dateStyle: 'medium', timeStyle: 'short',
    }).format(new Date(iso));

  /* Numbers restart daily. The counter is per browser; use a server for multiple counters. */
  function nextNumber(date) {
    const key = `${Cafe.config.storageKey}:counter`;
    const day = dateKey(date);
    let seq = 1;
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved && saved.day === day) seq = saved.seq + 1;
      localStorage.setItem(key, JSON.stringify({ day, seq }));
    } catch {
      seq = Number(String(date.getTime()).slice(-6)); // storage blocked
    }
    return `${Cafe.config.billPrefix}-${day}-${String(seq).padStart(4, '0')}`;
  }

  /* A donation is voluntary: it is added after GST and never taxed. */
  function withDonation(itemsTotal, donation) {
    const paise = Math.min(Math.max(toPaise(Number(donation) || 0), 0), toPaise(Cafe.config.maxDonation));
    return { donation: toRupees(paise), total: toRupees(toPaise(itemsTotal) + paise) };
  }

  /* A bill is a frozen snapshot, so later price changes do not alter it. */
  function createBill(lines, { customer = {}, donation = 0, payment = 'Cash' } = {}, date = new Date()) {
    const result = calculate(lines);
    if (!result.rows.length) return null;
    const { shopName, address, gstin } = Cafe.config;
    return { ...result, ...withDonation(result.total, donation), customer, payment, number: nextNumber(date), issuedAt: date.toISOString(), shop: { name: shopName, address, gstin } };
  }

  return { calculate, withDonation, createBill, money, formatTimestamp };
})();

/* ========== cart-state.js ========== */
window.Cafe = window.Cafe || {};

/* Cart store: holds only {id: qty}; prices always come from the menu. */
Cafe.cart = (() => {
  const { storage, storageKey, maxQty } = Cafe.config;
  const quantities = new Map();
  const listeners = new Set();
  const known = () => new Set(Cafe.catalog.map((item) => item.id));

  function persist() {
    try { window[storage].setItem(`${storageKey}:cart`, JSON.stringify([...quantities])); } catch { /* blocked or full */ }
  }

  function load() {
    quantities.clear();
    try {
      const ids = known();
      for (const [id, qty] of JSON.parse(window[storage].getItem(`${storageKey}:cart`)) || []) {
        if (ids.has(id) && Number.isInteger(qty) && qty > 0) quantities.set(id, Math.min(qty, maxQty));
      }
    } catch { /* corrupt or unavailable: start empty */ }
  }

  function set(id, qty) {
    if (!known().has(id)) return;
    const next = Math.max(0, Math.min(maxQty, qty));
    if (next === get(id)) return;
    if (next) quantities.set(id, next); else quantities.delete(id);
    persist();
    listeners.forEach((fn) => fn(id));
  }

  const get = (id) => quantities.get(id) || 0;

  return {
    load,
    get,
    add: (id) => set(id, get(id) || 1),
    increment: (id) => set(id, get(id) + 1),
    decrement: (id) => set(id, get(id) - 1),
    remove: (id) => set(id, 0),
    clear() {
      quantities.clear();
      persist();
      listeners.forEach((fn) => fn(null));
    },
    lines: () => [...quantities].map(([id, qty]) => ({ id, qty })),
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
})();

/* Small DOM helper shared by the views. Text is always set as text, never as HTML. */
Cafe.el = (tag, props = {}, ...children) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key.includes('-') || key === 'role' || key === 'scope') node.setAttribute(key, value);
    else node[key] = value;
  }
  node.append(...children);
  return node;
};

/* ========== menu-item-view.js ========== */
window.Cafe = window.Cafe || {};

/*
 * One isolated component per menu item: { element, update(qty) }.
 * To customise a single item without touching the shared renderer:
 *   Cafe.menuItemView.register('brownie', (component, item) => { ...decorate component.element... });
 */
Cafe.menuItemView = (() => {
  const overrides = new Map();

  function stepper(id, name, qty) {
    const { el } = Cafe;
    const button = (action, text, label) =>
      el('button', { type: 'button', textContent: text, 'data-action': action, 'data-id': id, 'aria-label': label });
    const output = el('output', { textContent: qty, 'aria-live': 'off' });
    const plus = button('increment', '+', `Add one more ${name}`);
    const root = el('div', { className: 'stepper', role: 'group', 'aria-label': `${name} quantity` },
      button('decrement', '−', `Remove one ${name}`), output, plus);
    const update = (next) => {
      output.textContent = next;
      plus.disabled = next >= Cafe.config.maxQty;
    };
    update(qty);
    return { element: root, update, plus };
  }

  function create(item) {
    const { el, config, billing } = Cafe;

    const image = el('img', {
      className: 'menu-item__image', alt: item.alt || item.name,
      loading: 'lazy', decoding: 'async', width: 400, height: 300,
    });
    image.addEventListener('error', () => {
      image.src = config.placeholderImage;
      image.alt = `${item.name} (photo unavailable)`;
    }, { once: true });
    image.src = item.image || config.placeholderImage;

    const add = el('button', {
      type: 'button', className: 'btn', textContent: 'Add',
      'data-action': 'add', 'data-id': item.id, 'aria-label': `Add ${item.name}`,
    });
    const qtyControl = stepper(item.id, item.name, 0);
    const controls = el('div', {}, add, qtyControl.element);

    const element = el('li', { className: 'menu-item', 'data-id': item.id, 'data-category': item.category },
      el('div', { className: 'menu-item__frame' }, image),
      el('div', { className: 'menu-item__body' },
        el('h3', { className: 'menu-item__title', textContent: item.name }),
        el('span', { className: 'menu-item__tag', textContent: item.category || '' }),
        el('p', { className: 'menu-item__desc', textContent: item.description || item.category }),
        el('div', { className: 'menu-item__footer' },
          el('span', { className: 'menu-item__price', textContent: billing.money(item.price) }),
          controls)));

    function update(qty) {
      const hadFocus = controls.contains(document.activeElement);
      const wasInCart = !qtyControl.element.hidden;
      const inCart = qty > 0;
      add.hidden = inCart;
      qtyControl.element.hidden = !inCart;
      qtyControl.update(qty);
      element.classList.toggle('is-in-cart', inCart);
      // Keep keyboard focus when Add and the stepper swap places.
      if (hadFocus && wasInCart !== inCart) (inCart ? qtyControl.plus : add).focus();
    }

    const component = { element, update };
    update(0);
    overrides.get(item.id)?.(component, item);
    return component;
  }

  function mount(container, menu) {
    const components = new Map();
    for (const item of menu) {
      if (!item.id || components.has(item.id) || !(item.price >= 0)) {
        console.warn('Skipped menu item (missing/duplicate id or bad price):', item);
        continue;
      }
      const component = create(item);
      components.set(item.id, component);
      container.append(component.element);
    }
    return components;
  }

  return { create, mount, stepper, register: (id, fn) => overrides.set(id, fn) };
})();

/* ========== bill-view.js ========== */
window.Cafe = window.Cafe || {};

/* Renders a bill snapshot into a container. */
Cafe.billView = (() => {
  function render(container, bill) {
    const { el, billing } = Cafe;
    const cell = (text) => el('td', { textContent: text });
    const summary = (label, value, className = '') =>
      el('tr', { className },
        el('th', { scope: 'row', colSpan: 3, textContent: label }),
        cell(billing.money(value)));

    const table = el('table', {},
      el('caption', { className: 'visually-hidden', textContent: `Items on bill ${bill.number}` }),
      el('thead', {}, el('tr', {},
        ...['Item', 'Qty', 'Rate', 'Amount'].map((text) => el('th', { scope: 'col', textContent: text })))),
      el('tbody', {}, ...bill.rows.map((row) =>
        el('tr', {}, cell(row.name), cell(row.qty), cell(billing.money(row.rate)), cell(billing.money(row.amount))))),
      el('tfoot', {},
        summary('Subtotal', bill.subtotal),
        ...bill.taxes.map((tax) => summary(tax.label, tax.amount)),
        ...(bill.donation ? [summary('Donation (no GST)', bill.donation)] : []),
        summary('Total payable', bill.total, 'bill__grand')));

    container.replaceChildren(
      el('header', { className: 'bill__shop' },
        el('h3', { textContent: bill.shop.name }),
        el('p', { textContent: bill.shop.address }),
        el('p', { textContent: `GSTIN: ${bill.shop.gstin}` })),
      el('div', { className: 'bill__meta' },
        el('p', { textContent: `Bill no. ${bill.number}` }),
        el('p', {}, el('time', { dateTime: bill.issuedAt, textContent: billing.formatTimestamp(bill.issuedAt) }))),
      ...(bill.customer?.name || bill.customer?.phone ? [el('p', { className: 'bill__customer',
        textContent: `Customer: ${[bill.customer.name, bill.customer.phone].filter(Boolean).join(', ')}` })] : []),
      table,
      el('p', { className: 'bill__payment', textContent: `Payment method: ${bill.payment || 'Cash'}` }),
      el('p', { className: 'bill__thanks', textContent: 'Thank you. Visit again.' }));
  }

  return { render };
})();

/* ========== export-actions.js ========== */
window.Cafe = window.Cafe || {};

/*
 * Print and PDF export. The PDF is built in the browser with no library or network:
 * the bill is drawn on A4 canvases (so system fonts supply the ₹ sign) and each page
 * is embedded as a JPEG. PDF text is therefore not selectable; use Print > Save as PDF for that.
 */
Cafe.exporter = (() => {
  const W = 1240, H = 1754, M = 90;   // A4 at 150 dpi
  const FONT = 'Outfit, system-ui, "Segoe UI", Roboto, "Noto Sans", sans-serif';

  function drawPages(bill) {
    const { money, formatTimestamp } = Cafe.billing;
    const pages = [];
    let ctx, y;

    function newPage() {
      const canvas = document.createElement('canvas');
      canvas.width = W; canvas.height = H;
      ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas is unavailable');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#000'; ctx.textBaseline = 'top';
      pages.push(canvas);
      y = M;
    }
    const font = (size, weight = 400) => { ctx.font = `${weight} ${size}px ${FONT}`; };
    const text = (value, x, align = 'left') => { ctx.textAlign = align; ctx.fillText(value, x, y); };
    const rule = (weight = 1) => { ctx.fillRect(M, y, W - 2 * M, weight); y += weight + 14; };

    function wrap(value, width) {
      const lines = [''];
      for (let word of String(value).split(/\s+/)) {
        const last = lines.length - 1;
        const joined = lines[last] ? `${lines[last]} ${word}` : word;
        if (ctx.measureText(joined).width <= width) { lines[last] = joined; continue; }
        if (lines[last]) lines.push('');
        while (ctx.measureText(word).width > width) {   // break very long words
          let cut = word.length - 1;
          while (cut > 1 && ctx.measureText(word.slice(0, cut)).width > width) cut -= 1;
          lines[lines.length - 1] = word.slice(0, cut);
          lines.push('');
          word = word.slice(cut);
        }
        lines[lines.length - 1] = word;
      }
      return lines;
    }
    function centred(value, size, weight) {
      font(size, weight);
      for (const line of wrap(value, W - 2 * M)) { text(line, W / 2, 'center'); y += size * 1.35; }
    }

    const cols = { item: M, qty: 690, rate: 910, amount: W - M };
    const band = (top, height, color) => {
      const ink = ctx.fillStyle;
      ctx.fillStyle = color; ctx.fillRect(M, top, W - 2 * M, height); ctx.fillStyle = ink;
    };
    function tableHead() {
      band(y - 12, 52, '#2a1a47'); ctx.fillStyle = '#fff';
      font(24, 700);
      text('Item', cols.item + 16); text('Qty', cols.qty, 'right'); text('Rate', cols.rate, 'right'); text('Amount', cols.amount - 16, 'right');
      y += 56; ctx.fillStyle = '#000';
    }

    newPage();
    const head = ctx.createLinearGradient(0, 0, W, 0);
    head.addColorStop(0, '#2a1a47'); head.addColorStop(0.55, '#5b2bbf'); head.addColorStop(1, '#d12e6f');
    ctx.fillStyle = head; ctx.fillRect(0, 0, W, 300);
    ctx.fillStyle = '#fff';
    centred(bill.shop.name, 60, 800);
    centred(bill.shop.address, 26);
    centred(`GSTIN: ${bill.shop.gstin}`, 26);
    y = Math.max(y + 40, 340); ctx.fillStyle = '#2a1a47';
    font(26);
    text(`Bill no. ${bill.number}`, M);
    text(formatTimestamp(bill.issuedAt), W - M, 'right');
    y += 50;
    const who = [bill.customer?.name, bill.customer?.phone].filter(Boolean).join(', ');
    if (who) { for (const line of wrap(`Customer: ${who}`, W - 2 * M)) { text(line, M); y += 36; } }
    y += 24;
    tableHead();

    for (const row of bill.rows) {
      font(26);
      const name = wrap(row.name, cols.qty - M - 90);
      if (y + name.length * 36 + 20 > H - M) { newPage(); tableHead(); font(26); }
      text(String(row.qty), cols.qty, 'right');
      text(money(row.rate), cols.rate, 'right');
      text(money(row.amount), cols.amount - 16, 'right');
      for (const line of name) { text(line, cols.item + 16); y += 36; }
      y += 8; ctx.fillStyle = '#e2d8f2'; rule(1); ctx.fillStyle = '#2a1a47';
    }

    if (y + 320 + bill.taxes.length * 44 > H - M) newPage();
    y += 10;
    const summary = (label, value, size = 28, weight = 400) => {
      font(size, weight); text(label, cols.rate, 'right'); text(money(value), cols.amount - 16, 'right'); y += size * 1.6;
    };
    summary('Subtotal', bill.subtotal);
    bill.taxes.forEach((tax) => summary(tax.label, tax.amount));
    if (bill.donation) summary('Donation (no GST)', bill.donation);
    y += 16;
    band(y - 18, 74, '#ffb627');
    summary('Total payable', bill.total, 36, 700);
    y += 30;
    font(28, 600); text(`Payment method: ${bill.payment || 'Cash'}`, M);
    y += 70;
    ctx.fillStyle = '#a81f57';
    centred('Thank you. Visit again.', 30, 700);
    return pages;
  }

  function buildPdf(pages) {
    const encoder = new TextEncoder();
    const chunks = [], offsets = [];
    let length = 0;
    const push = (data) => {
      const bytes = typeof data === 'string' ? encoder.encode(data) : data;
      chunks.push(bytes); length += bytes.length;
    };
    const object = (id, head, stream) => {
      offsets[id] = length;
      push(`${id} 0 obj\n${head}\n`);
      if (stream) { push('stream\n'); push(stream); push('\nendstream\n'); }
      push('endobj\n');
    };

    push('%PDF-1.4\n');
    object(1, '<< /Type /Catalog /Pages 2 0 R >>');
    object(2, `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}] >>`);
    pages.forEach((canvas, i) => {
      const [page, content, image] = [3 + i * 3, 4 + i * 3, 5 + i * 3];
      const url = canvas.toDataURL('image/jpeg', 0.92);
      if (!url.startsWith('data:image/jpeg')) throw new Error('Image encoding is blocked');
      const jpeg = Uint8Array.from(atob(url.split(',')[1]), (c) => c.charCodeAt(0));
      const draw = 'q 595 0 0 842 0 0 cm /Im0 Do Q';
      object(page, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ${image} 0 R >> >> /Contents ${content} 0 R >>`);
      object(content, `<< /Length ${draw.length} >>`, draw);
      object(image, `<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>`, jpeg);
    });

    const xref = length, size = offsets.length;
    push(`xref\n0 ${size}\n0000000000 65535 f \n`);
    for (let id = 1; id < size; id += 1) push(`${String(offsets[id]).padStart(10, '0')} 00000 n \n`);
    push(`trailer\n<< /Size ${size} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(chunks, { type: 'application/pdf' });
  }

  // Inside a claude.ai hosted page, printing is blocked and downloads go through the host.
  const hosted = Boolean(window.claude?.use);

  async function downloadPdf(bill) {
    const blob = buildPdf(drawPages(bill));
    if (hosted) {
      const downloads = await window.claude.use('downloads');
      if (!downloads) throw new Error('Downloads are unavailable in this view');
      await downloads.save({ filename: `${bill.number}.pdf`, data: blob });
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = Cafe.el('a', { href: url, download: `${bill.number}.pdf` });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  return { print: () => window.print(), downloadPdf, canPrint: !hosted };
})();

/* ========== app.js ========== */
/* Wires the store, views and actions together. */
(() => {
  const { config, menu, cart, billing, billView, exporter, menuItemView, el } = window.Cafe;
  const $ = (id) => document.getElementById(id);
  const BILL_KEY = `${config.storageKey}:bill`;
  let bill = null;

  $('shop-name').textContent = config.shopName;
  $('shop-address').textContent = config.address.includes('TBD_SOURCE') ? '' : config.address;

  cart.load();
  const cards = menuItemView.mount($('menu-grid'), menu);
  const lines = new Map(); // id -> order line, so focus survives updates

  /* ---------- Category filter ---------- */
  const categories = ['All', ...new Set(menu.map((item) => item.category).filter(Boolean))];
  categories.forEach((category, i) => {
    const button = el('button', { type: 'button', className: 'btn', textContent: category, 'aria-pressed': String(i === 0) });
    button.addEventListener('click', () => {
      [...$('filters').children].forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      cards.forEach(({ element }) => {
        element.hidden = category !== 'All' && element.dataset.category !== category;
      });
    });
    $('filters').append(button);
  });

  /* ---------- Build your plate ---------- */
  const { plate, plateId, catalog } = window.Cafe;
  for (const [group, list] of [['base', plate.bases], ['curry', plate.curries]]) {
    list.forEach((option, i) => {
      const input = el('input', { type: 'radio', name: group, value: option.id, checked: i === 0 });
      $(`${group}-choices`).append(el('label', { className: 'choice' }, input,
        el('span', { textContent: `${option.name} ${billing.money(option.price).replace('.00', '')}` })));
    });
  }
  const chosenPlate = () => {
    const form = $('builder-form');
    return catalog.find((item) => item.id === plateId(form.elements.base.value, form.elements.curry.value));
  };
  function showPlate() {
    const item = chosenPlate();
    const { base, curry } = $('builder-form').elements;
    $('plate-name').textContent = item ? `${item.name}:` : `Choose ${!base.value && !curry.value ? 'a dish and a curry' : !base.value ? 'a dish' : 'a curry'}.`;
    $('plate-price').textContent = item ? billing.money(item.price) : '';
    $('builder-add').disabled = !item;
    $('builder-clear').disabled = !base.value && !curry.value;
  }
  $('builder-form').addEventListener('change', showPlate);
  $('builder-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const item = chosenPlate();
    if (item) cart.increment(item.id);
  });
  // Unticks the dish and curry only; the order itself is left alone.
  $('builder-clear').addEventListener('click', () => {
    $('builder-form').querySelectorAll('input[type=radio]').forEach((input) => { input.checked = false; });
    showPlate();
    $('base-choices').querySelector('input').focus({ preventScroll: true });
    announce('Dish and curry selection cleared.');
  });
  showPlate();

  /* ---------- Customer and donation (kept for this tab only) ---------- */
  const DETAILS_KEY = `${config.storageKey}:details`;
  const fields = ['customer-name', 'customer-phone', 'donation'];
  const extras = () => ({
    payment: $('details').elements.payment.value,
    customer: { name: $('customer-name').value.trim(), phone: $('customer-phone').value.trim() },
    donation: billing.withDonation(0, $('donation').value).donation,
  });
  function phoneOk() {
    const value = $('customer-phone').value.trim();
    const ok = !value || /^(\+91[\s-]?)?\d{5}[\s-]?\d{5}$/.test(value);
    $('phone-error').hidden = ok;
    $('customer-phone').setAttribute('aria-invalid', String(!ok));
    return ok;
  }
  function detailsChanged() {
    try { sessionStorage.setItem(DETAILS_KEY, JSON.stringify([...fields.map((id) => $(id).value), $('details').elements.payment.value])); } catch { /* unavailable */ }
    document.querySelectorAll('[data-donation]').forEach((b) =>
      b.setAttribute('aria-pressed', String(Number(b.dataset.donation) === extras().donation)));
    if (bill) showBill(null); // changed details need a new bill
    renderCart();
  }
  function resetDetails() {
    $('details').reset();
    phoneOk();
    detailsChanged();
  }
  $('details').addEventListener('input', () => {
    if (!$('phone-error').hidden) phoneOk();
    detailsChanged();
  });
  $('details').addEventListener('submit', (event) => event.preventDefault());
  $('customer-phone').addEventListener('change', phoneOk);
  $('donation-choices').addEventListener('click', (event) => {
    const button = event.target.closest('[data-donation]');
    if (!button) return;
    $('donation').value = Number(button.dataset.donation) || '';
    detailsChanged();
  });

  /* ---------- Social links ---------- */
  for (const [name, url] of Object.entries(config.social)) {
    const link = url.startsWith('https://')
      ? el('a', { href: url, target: '_blank', rel: 'noopener noreferrer', textContent: name })
      : el('span', { textContent: name, title: `${name} link not added yet` });
    link.dataset.network = name;
    $('social').append(el('li', {}, link));
  }

  /* ---------- Order panel ---------- */
  function createLine(row) {
    const control = menuItemView.stepper(row.id, row.name, row.qty);
    const amount = el('span', { className: 'cart-line__amount' });
    const element = el('li', { className: 'cart-line' },
      el('div', {},
        el('span', { className: 'cart-line__name', textContent: row.name }),
        el('span', { className: 'cart-line__rate', textContent: `${billing.money(row.rate)} each` })),
      amount,
      control.element,
      el('button', {
        type: 'button', className: 'btn btn--quiet cart-line__remove', textContent: 'Remove',
        'data-action': 'remove', 'data-id': row.id, 'aria-label': `Remove ${row.name} from order`,
      }));
    return { element, update(next) { control.update(next.qty); amount.textContent = billing.money(next.amount); } };
  }

  function renderCart() {
    const result = billing.calculate(cart.lines());
    const ids = new Set(result.rows.map((row) => row.id));
    const hadFocus = $('cart-lines').contains(document.activeElement);

    lines.forEach((line, id) => {
      if (!ids.has(id)) { line.element.remove(); lines.delete(id); }
    });
    result.rows.forEach((row) => {
      if (!lines.has(row.id)) {
        lines.set(row.id, createLine(row));
        $('cart-lines').append(lines.get(row.id).element);
      }
      lines.get(row.id).update(row);
    });
    if (hadFocus && !$('cart-lines').contains(document.activeElement)) $('cart-title').focus();

    const total = (label, value, className = '') =>
      el('div', { className }, el('dt', { textContent: label }), el('dd', { textContent: billing.money(value) }));
    $('cart-totals').replaceChildren(
      total('Subtotal', result.subtotal),
      ...result.taxes.map((tax) => total(tax.label, tax.amount)),
      ...(extras().donation ? [total('Donation (no GST)', extras().donation)] : []),
      total('Grand total', billing.withDonation(result.total, extras().donation).total, 'totals__grand'));

    const empty = !result.rows.length;
    $('cart-empty').hidden = !empty;
    $('generate').disabled = empty;
    $('clear').disabled = empty;
    $('cart-bar-summary').textContent =
      `${result.itemCount} ${result.itemCount === 1 ? 'item' : 'items'}, ${billing.money(billing.withDonation(result.total, extras().donation).total)}`;
    return result;
  }

  const announce = (message) => { $('announcer').textContent = message; };

  /* ---------- Bill ---------- */
  function showBill(next) {
    bill = next;
    $('bill-section').hidden = !bill;
    $('export-status').textContent = '';
    $('export-status').classList.remove('is-error');
    if (bill) billView.render($('bill'), bill); else $('bill').replaceChildren();
    try {
      if (bill) sessionStorage.setItem(BILL_KEY, JSON.stringify(bill));
      else sessionStorage.removeItem(BILL_KEY);
    } catch { /* storage unavailable */ }
  }

  const signature = (rows) => JSON.stringify(rows.map((r) => [r.id, r.qty, r.rate, r.taxRate]));

  /* ---------- Events ---------- */
  document.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (button) cart[button.dataset.action](button.dataset.id);
  });

  cart.subscribe((id) => {
    if (id) cards.get(id)?.update(cart.get(id));
    else cards.forEach((card) => card.update(0));
    const result = renderCart();
    const stale = Boolean(bill);
    if (stale) showBill(null); // an edited order needs a new bill
    const item = window.Cafe.catalog.find((m) => m.id === id);
    announce(`${item ? `${item.name}: ${cart.get(id)}. ` : 'Order cleared. '}Total ${billing.money(billing.withDonation(result.total, extras().donation).total)}.${stale ? ' Bill removed; generate it again.' : ''}`);
  });

  const mobile = window.matchMedia('(max-width: 52rem)');
  function setSheet(open, restoreFocus = true) {
    $('cart').classList.toggle('is-open', open);
    $('cart-open').setAttribute('aria-expanded', String(open));
    document.querySelectorAll('.site-header, .hero, .menu, .bill-section, .site-footer, .cart-bar')
      .forEach((node) => { node.inert = open; });
    if (open) requestAnimationFrame(() => $('cart-title').focus());
    else if (restoreFocus && mobile.matches) $('cart-open').focus();
  }
  $('cart-open').addEventListener('click', () => setSheet(true));
  $('cart-close').addEventListener('click', () => setSheet(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && $('cart').classList.contains('is-open')) setSheet(false);
  });
  mobile.addEventListener('change', () => setSheet(false, false));

  // Two presses to clear, so one stray tap does not lose an order.
  let armed = 0;
  const disarm = () => { clearTimeout(armed); armed = 0; $('clear').textContent = 'Clear order'; };
  $('clear').addEventListener('click', () => {
    if (armed) { disarm(); cart.clear(); resetDetails(); return; }
    $('clear').textContent = 'Press again to clear';
    announce('Press again to clear the order.');
    armed = setTimeout(disarm, 4000);
  });

  $('generate').addEventListener('click', () => {
    const preview = billing.calculate(cart.lines());
    if (!preview.rows.length) return announce('Add at least one item before generating a bill.');
    if (!phoneOk()) return $('customer-phone').focus();
    // An unchanged order keeps its bill number (any edit removes the bill).
    if (!bill) showBill(billing.createBill(cart.lines(), extras()));
    setSheet(false, false);
    $('bill-heading').focus({ preventScroll: true });
    $('bill-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    announce(`Bill ${bill.number} ready. Total ${billing.money(bill.total)}.`);
  });

  $('print').addEventListener('click', () => exporter.print());
  $('download').addEventListener('click', async () => {
    const status = $('export-status');
    status.classList.remove('is-error');
    try {
      const { number } = bill;
      await exporter.downloadPdf(bill);
      status.textContent = `${number}.pdf saved.`;
    } catch (error) {
      console.error(error);
      status.classList.add('is-error');
      status.textContent = exporter.canPrint
        ? 'Could not create the PDF in this browser. Choose Print, then "Save as PDF".'
        : 'The PDF was not saved. Press Download PDF to try again.';
    }
  });
  $('new-order').addEventListener('click', () => {
    showBill(null);
    cart.clear();
    resetDetails();
    window.scrollTo({ top: 0 });
    $('menu').focus({ preventScroll: true });
  });

  $('print').hidden = !exporter.canPrint;

  /* ---------- Initial paint ---------- */
  cards.forEach((card, id) => card.update(cart.get(id)));
  try {
    const saved = JSON.parse(sessionStorage.getItem(DETAILS_KEY));
    saved?.slice(0, fields.length).forEach((value, i) => { $(fields[i]).value = value; });
    if (saved?.[fields.length]) $('details').elements.payment.value = saved[fields.length];
  } catch { /* ignore damaged details */ }
  document.querySelectorAll('[data-donation]').forEach((b) =>
    b.setAttribute('aria-pressed', String(Number(b.dataset.donation) === extras().donation)));
  const current = renderCart();
  try {
    const saved = JSON.parse(sessionStorage.getItem(BILL_KEY));
    const sameShop = saved?.shop.name === config.shopName && saved.shop.address === config.address && saved.shop.gstin === config.gstin;
    if (sameShop && signature(saved.rows) === signature(current.rows)) showBill(saved);
  } catch { /* ignore a damaged saved bill */ }
})();

/* ========== site.js ========== */
/* Theme switch and the Home / Menu / Customise views. */
(() => {
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setTheme(theme) {
    root.dataset.theme = theme;
    $('theme-toggle').setAttribute('aria-checked', String(theme === 'dark'));
  }
  $('theme-toggle').addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('cafe-theme', theme); } catch { /* not remembered */ }
    if (!document.startViewTransition || calm.matches) return setTheme(theme);
    // The new theme spreads out in a circle from the switch.
    const box = $('theme-toggle').getBoundingClientRect();
    root.style.setProperty('--reveal-x', `${box.left + box.width / 2}px`);
    root.style.setProperty('--reveal-y', `${box.top + box.height / 2}px`);
    root.classList.add('theme-changing');
    document.startViewTransition(() => setTheme(theme))
      .finished.finally(() => root.classList.remove('theme-changing'));
  });
  setTheme(root.dataset.theme || 'light');

  /* Menu cards pop in one after another, after a filter change or on returning to the menu. */
  function popCards() {
    if (calm.matches) return;
    document.querySelectorAll('.menu-item:not([hidden])').forEach((card, i) => {
      card.animate(
        [{ opacity: 0, transform: 'translateY(32px) scale(0.85)' }, { opacity: 1, transform: 'none' }],
        { duration: 500, delay: Math.min(i, 9) * 70, easing: 'cubic-bezier(.2,.9,.25,1.35)', fill: 'backwards' });
    });
  }
  $('filters').addEventListener('click', (event) => { if (event.target.closest('button')) popCards(); });

  function route(moveFocus) {
    const hash = location.hash || '#home';
    const custom = hash === '#build';
    $('build').hidden = !custom;
    $('menu-view').hidden = custom;
    $('home').hidden = custom;
    document.querySelectorAll('.nav a').forEach((link) => {
      if (link.getAttribute('href') === hash) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (custom) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (moveFocus) $('build-title').focus({ preventScroll: true });
    } else if (moveFocus && hash === '#menu') {
      $('menu').scrollIntoView();
      popCards();
    } else if (moveFocus && hash === '#home') {
      window.scrollTo({ top: 0 });
    }
  }
  window.addEventListener('hashchange', () => route(true));
  route(false);

  // Visible confirmation after adding a plate.
  let timer = 0;
  $('builder-form').addEventListener('submit', (event) => {
    const button = event.submitter;
    if (!button) return;
    button.textContent = 'Added ✓';
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = 'Add to order'; }, 1200);
  });
})();
