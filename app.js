/**
 * app.js
 * EN: Main interactive logic + editable content for the restaurant website (menu, branches, links, i18n).
 * AR: منطق الموقع الأساسي + المحتوى القابل للتعديل (القائمة، الفروع، الروابط، والترجمة).
 *
 * Safe edits (EN/AR):
 * - Texts, images, prices, phone numbers, emails, social links, branch addresses/hours: SAFE to change.
 *   - AR: النصوص/الصور/الأسعار/أرقام الهاتف/البريد/روابط السوشيال/العناوين/ساعات العمل: آمن التعديل.
 * - IDs / keys (menu item `id`, branch `id`, `category`, `badge`): change carefully.
 *   - AR: المعرّفات/المفاتيح (`id`/`category`/`badge`): عدّل بحذر لأنها مرتبطة بالترجمة والواجهات.
 *
 * Important: This file contains NO server/email sending.
 * EN: "Send Email" opens the user's mail app (mailto). "Send WhatsApp" opens wa.me with a pre-filled message.
 * AR: زر البريد يفتح تطبيق البريد (mailto)، وزر واتساب يفتح wa.me برسالة جاهزة.
 */

// EN: Global site settings (brand + contact + socials + branches).
// AR: إعدادات الموقع العامة (الهوية + التواصل + السوشيال + الفروع).
const SITE = {
  name: "Saffron & Stone",

  // EN: Main contact email used by the contact form (mailto).
  // AR: البريد الرئيسي المستخدم في نموذج التواصل (mailto).
  email: "hello@saffronandstone.com",

  // EN: Phone shown to users (any readable format is OK).
  // AR: رقم الهاتف المعروض للمستخدم (أي تنسيق مقروء مناسب).
  phoneDisplay: "+20 1142635542",

  // EN: Phone used in the clickable `tel:` link (recommended E.164, e.g. "+201142635542").
  // AR: رقم الهاتف المستخدم في رابط `tel:` (يفضل E.164 مثل: "+201142635542").
  // Note/ملاحظة: Having "++" may break some dialers; keep it as a single leading "+".
  phoneE164: "+201142635542",

  // EN: WhatsApp number used to build `https://wa.me/<number>` (digits only recommended, e.g. "201142635542").
  // AR: رقم واتساب المستخدم لبناء رابط `wa.me` (يفضل أرقام فقط مثل: "201142635542").
  whatsappE164: "+20 1142635542",

  // EN: Default WhatsApp message (used by the floating button and empty cart checkout).
  // AR: رسالة واتساب الافتراضية (تستخدم في زر واتساب العائم وعند سلة فارغة).
  defaultWhatsAppMessage: "Hi! I'd like to place an order.",

  // EN: Currency code used in price formatting (e.g., "USD", "EGP", "SAR").
  // AR: كود العملة المستخدم لعرض الأسعار (مثل: "USD" أو "EGP" أو "SAR").
  currency: "USD",

  // EN: Social media links (used in the footer icons).
  // AR: روابط السوشيال ميديا (تُستخدم في أيقونات الفوتر).
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    tiktok: "https://www.tiktok.com/",

    // EN: Optional direct WhatsApp link (footer icon). This is independent from `whatsappE164`.
    // AR: رابط واتساب مباشر اختياري (أيقونة الفوتر). مستقل عن `whatsappE164`.
    whatsapp: "https://wa.me/201142635542"
  },

  // EN: Branch list used in the Locations section + embedded maps.
  // AR: قائمة الفروع المستخدمة في قسم المواقع + الخرائط المدمجة.
  branches: [
    {
      // EN: Stable ID used for Arabic overrides in I18N (keys: branches.<id>.*).
      // AR: معرّف ثابت يُستخدم لإظهار نصوص عربية بديلة داخل I18N (مفاتيح: branches.<id>.*).
      id: "downtown",

      // EN: Display name (fallback when no translation exists).
      // AR: اسم العرض (يستخدم كبديل عند عدم وجود ترجمة).
      name: "Downtown",

      // EN: Address shown on the card (also used by the map query by default).
      // AR: العنوان المعروض (ويُستخدم غالبًا في استعلام الخريطة).
      address: "123 Market St, San Francisco, CA",

      // EN: Branch phone shown to users (readable format).
      // AR: هاتف الفرع المعروض للمستخدم (تنسيق مقروء).
      phoneDisplay: "+20 1142635542",

      // EN: Branch phone for `tel:` link (recommended E.164).
      // AR: هاتف الفرع لرابط `tel:` (يفضل E.164).
      phoneE164: "+201142635542",

      // EN: Opening hours text (pure display).
      // AR: نص ساعات العمل (للعرض فقط).
      hours: "Mon–Sun • 11:00 AM – 10:00 PM",

      // EN: The address/query used to open Google Maps and embed the map.
      // AR: النص المستخدم لفتح خرائط Google ودمج الخريطة.
      mapQuery: "123 Market St, San Francisco, CA"
    },
    {
      id: "riverside",
      name: "Riverside",
      address: "88 Riverside Ave, San Jose, CA",
      phoneDisplay: "+1 (555) 013-2046",
      phoneE164: "+15550132046",
      hours: "Mon–Thu • 11:00 AM – 9:00 PM • Fri–Sun • 11:00 AM – 11:00 PM",
      mapQuery: "88 Riverside Ave, San Jose, CA"
    },
    {
      id: "uptown",
      name: "Uptown",
      address: "500 Uptown Blvd, Oakland, CA",
      phoneDisplay: "+1 (555) 013-2047",
      phoneE164: "+15550132047",
      hours: "Mon–Sun • 12:00 PM – 10:00 PM",
      mapQuery: "500 Uptown Blvd, Oakland, CA"
    }
  ]
};

// EN: Menu data. This powers the Menu section, item dialog, and the cart.
// AR: بيانات القائمة. تُستخدم في قسم القائمة، نافذة التفاصيل، والسلة.
//
// Safe edits (EN/AR):
// - `name`, `description`, `price`, `image`, `alt`: SAFE.
// - AR: `name`/`description`/`price`/`image`/`alt`: آمن.
// - `id`: change carefully (used for cart keys + Arabic overrides: menuItems.<id>.*).
// - AR: `id`: عدله بحذر لأنه يُستخدم في السلة ومفاتيح الترجمة.
// - `category`: must match the category keys in I18N (category.<value>).
// - AR: `category`: يجب أن يطابق مفاتيح التصنيفات في I18N.
// - `badge`: must match I18N badge keys (badge.<value>). Leave empty to hide.
// - AR: `badge`: يجب أن يطابق مفاتيح الشارات في I18N. اتركه فارغًا لإخفائه.
const MENU_ITEMS = [
  {
    id: "signature-burger",
    category: "meals",
    name: "Signature Smash Burger",
    description: "Double patty, melted cheddar, pickles, house sauce, toasted brioche.",
    price: 14.5,
    badge: "best_seller",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
    alt: "Smash burger with fries"
  },
  {
    id: "chicken-sandwich",
    category: "meals",
    name: "Crispy Chicken Sandwich",
    description: "Buttermilk chicken, slaw, spicy honey, pickled onions.",
    price: 13.75,
    image: "https://images.unsplash.com/photo-1606756790138-261d2b21cd75?auto=format&fit=crop&w=900&q=80",
    alt: "Crispy chicken sandwich"
  },
  {
    id: "pasta-alfredo",
    category: "meals",
    name: "Creamy Alfredo Pasta",
    description: "Silky parmesan cream sauce, garlic, cracked pepper, herbs.",
    price: 16.0,
    image: "https://images.unsplash.com/photo-1521389508051-d7ffb5dc8f8f?auto=format&fit=crop&w=900&q=80",
    alt: "Creamy pasta plate"
  },
  {
    id: "salmon-bowl",
    category: "meals",
    name: "Citrus Salmon Bowl",
    description: "Roasted salmon, jasmine rice, avocado, cucumber, citrus glaze.",
    price: 17.5,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80",
    alt: "Salmon rice bowl"
  },
  {
    id: "garden-salad",
    category: "meals",
    name: "Garden Crunch Salad",
    description: "Seasonal greens, roasted corn, tomatoes, feta, lemon vinaigrette.",
    price: 11.25,
    badge: "vegetarian",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
    alt: "Fresh salad bowl"
  },
  {
    id: "chef-special-ribs",
    category: "specials",
    name: "Slow-Cooked BBQ Ribs",
    description: "Fall-off-the-bone ribs, smoky glaze, house slaw, fries.",
    price: 22.0,
    badge: "special",
    image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=900&q=80",
    alt: "BBQ ribs on a plate"
  },
  {
    id: "truffle-fries",
    category: "specials",
    name: "Truffle Parmesan Fries",
    description: "Crispy fries, truffle oil, parmesan, chives, garlic aioli.",
    price: 8.5,
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=900&q=80",
    alt: "Truffle fries"
  },
  {
    id: "spicy-wings",
    category: "specials",
    name: "Sticky Spicy Wings",
    description: "Hot glaze, sesame, scallions, served with ranch dip.",
    price: 12.0,
    badge: "spicy",
    image: "https://images.unsplash.com/photo-1604908554162-46d7d84b1f4e?auto=format&fit=crop&w=900&q=80",
    alt: "Spicy chicken wings"
  },
  {
    id: "steak-butter",
    category: "specials",
    name: "Herb Butter Steak",
    description: "Juicy steak, herb butter, roasted veggies, chimichurri.",
    price: 26.0,
    image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80",
    alt: "Steak with herb butter"
  },
  {
    id: "soup-of-day",
    category: "specials",
    name: "Soup of the Day",
    description: "Ask us what’s simmering today—served with warm bread.",
    price: 7.25,
    image: "https://images.unsplash.com/photo-1604908177060-1f3f954965ed?auto=format&fit=crop&w=900&q=80",
    alt: "Bowl of soup"
  },
  {
    id: "chocolate-cake",
    category: "desserts",
    name: "Molten Chocolate Cake",
    description: "Warm center, vanilla bean ice cream, cocoa dust.",
    price: 8.75,
    badge: "popular",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
    alt: "Chocolate dessert"
  },
  {
    id: "cheesecake",
    category: "desserts",
    name: "New York Cheesecake",
    description: "Creamy cheesecake, berry compote, buttery crust.",
    price: 8.5,
    image: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=900&q=80",
    alt: "Slice of cheesecake"
  },
  {
    id: "tiramisu",
    category: "desserts",
    name: "Classic Tiramisu",
    description: "Espresso-soaked layers, mascarpone cream, cocoa.",
    price: 8.25,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
    alt: "Tiramisu dessert"
  },
  {
    id: "ice-cream",
    category: "desserts",
    name: "House Ice Cream Scoop",
    description: "Vanilla, chocolate, or strawberry. Ask about seasonal flavors.",
    price: 5.5,
    image: "https://images.unsplash.com/photo-1514995669114-6081e934b693?auto=format&fit=crop&w=900&q=80",
    alt: "Ice cream scoops"
  },
  {
    id: "fruit-parfait",
    category: "desserts",
    name: "Fruit & Yogurt Parfait",
    description: "Greek yogurt, honey, granola, fresh fruit.",
    price: 6.75,
    badge: "light",
    image: "https://images.unsplash.com/photo-1494597564530-871f2b93ac55?auto=format&fit=crop&w=900&q=80",
    alt: "Yogurt parfait"
  },
  {
    id: "espresso",
    category: "drinks",
    name: "Espresso",
    description: "Rich, bold shot—perfect on its own or with dessert.",
    price: 3.5,
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80",
    alt: "Espresso cup"
  },
  {
    id: "iced-latte",
    category: "drinks",
    name: "Iced Latte",
    description: "Chilled espresso with creamy milk and light foam.",
    price: 5.25,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
    alt: "Iced latte in a glass"
  },
  {
    id: "sparkling-lemonade",
    category: "drinks",
    name: "Sparkling Lemonade",
    description: "Fresh lemon, light sweetness, sparkling finish.",
    price: 4.75,
    image: "https://images.unsplash.com/photo-1464306076886-da185f6a7805?auto=format&fit=crop&w=900&q=80",
    alt: "Sparkling lemonade"
  },
  {
    id: "mint-tea",
    category: "drinks",
    name: "Mint Tea",
    description: "Fresh mint leaves, served hot with optional honey.",
    price: 3.95,
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80",
    alt: "Cup of tea"
  },
  {
    id: "berry-smoothie",
    category: "drinks",
    name: "Berry Smoothie",
    description: "Mixed berries, yogurt, and a splash of citrus.",
    price: 6.25,
    badge: "cold",
    image: "https://images.unsplash.com/photo-1524594150409-4e0c4b1e8e53?auto=format&fit=crop&w=900&q=80",
    alt: "Berry smoothie"
  }
];

// EN: Small DOM helper (shortcut for querySelector).
// AR: دالة مساعدة صغيرة للـ DOM (اختصار لـ querySelector).
const $ = (selector, root = document) => root.querySelector(selector);

// EN: Runtime state (changes as the user interacts).
// AR: حالة التشغيل (تتغير مع تفاعل المستخدم).
const state = {
  // EN: Current UI language ("en" or "ar").
  // AR: لغة الواجهة الحالية ("en" أو "ar").
  lang: "en",

  // EN: Selected menu category filter (must match values in MENU_ITEMS.category).
  // AR: التصنيف المختار لفلترة القائمة (يجب أن يطابق MENU_ITEMS.category).
  category: "all",

  // EN: Search text typed in the menu search box.
  // AR: نص البحث المكتوب في مربع البحث.
  query: "",

  // EN: Cart contents as Map<menuItemId, quantity>.
  // AR: محتوى السلة كـ Map<معرف-العنصر, الكمية>.
  cart: new Map(),

  // EN: Which item is currently shown in the item details dialog.
  // AR: العنصر الذي يتم عرضه الآن في نافذة تفاصيل العنصر.
  activeItemId: null
};

// EN: localStorage key used to persist language choice across page reloads.
// AR: مفتاح localStorage لحفظ اختيار اللغة بعد إعادة تحميل الصفحة.
const LANG_STORAGE_KEY = "ss_lang";

// EN: Supported languages list (used for validation).
// AR: قائمة اللغات المدعومة (للتحقق).
const SUPPORTED_LANGS = ["en", "ar"];

// EN: Translation dictionary.
// AR: قاموس الترجمة.
//
// Safe edits (EN/AR):
// - You can safely change any displayed text here.
// - AR: يمكنك تعديل أي نص معروض هنا بأمان.
//
// Be careful (EN/AR):
// - Keys like "category.<name>", "badge.<name>", "branches.<id>.*", "menuItems.<id>.*" must stay consistent with data.
// - AR: مفاتيح مثل "category.<name>" و "badge.<name>" و "branches.<id>.*" و "menuItems.<id>.*" يجب أن تتطابق مع البيانات.
const I18N = {
  en: {
    "meta.title": "Saffron & Stone | Restaurant Menu",
    "meta.description":
      "Explore our menu, discover locations with Google Maps, and send feedback or complaints by email or WhatsApp.",
    "meta.ogTitle": "Saffron & Stone — Restaurant Menu",
    "meta.ogDescription":
      "Interactive menu with categories, cart, WhatsApp checkout, branches with maps, and a contact & complaints form.",

    "site.brandName": SITE.name,

    "a11y.skipToContent": "Skip to content",
    "a11y.brandHome": "Saffron and Stone (Home)",
    "a11y.openMenu": "Open menu",
    "a11y.primaryNav": "Primary",
    "a11y.cartItems": "Cart items",
    "a11y.chatOnWhatsApp": "Chat on WhatsApp",
    "a11y.closeDialog": "Close dialog",
    "a11y.closeCart": "Close cart",

    "header.language": "Language",
    "header.cart": "Cart",
    "header.viewMenu": "View Menu",

    "nav.home": "Home",
    "nav.menu": "Menu",
    "nav.locations": "Locations",
    "nav.contact": "Contact",

    "hero.kicker": "Modern comfort food • Fresh daily",
    "hero.title": "Warm plates. Bright flavors. Zero fuss.",
    "hero.subtitle":
      "Browse our interactive menu, build your order, and send it in one tap via WhatsApp. Prefer email? Use our contact & complaints form anytime.",
    "hero.cta.viewMenu": "View Menu",
    "hero.cta.orderNow": "Order Now",
    "hero.cta.contactUs": "Contact Us",
    "hero.highlightsLabel": "Highlights",
    "hero.points.pickup": "Fast pickup & delivery",
    "hero.points.specials": "Seasonal specials every week",
    "hero.points.support": "Friendly support for feedback",
    "hero.galleryLabel": "Food gallery",
    "hero.galleryAlt1": "Juicy burger with fries",
    "hero.galleryAlt2": "A warm table of shared dishes",
    "hero.galleryAlt3": "Fresh salad bowl with colorful ingredients",

    "features.title": "Made for cravings and comfort",
    "features.subtitle":
      "A clean, minimal design with warm tones—built for speed, accessibility, and easy content edits later.",
    "features.cards.menu.title": "Interactive menu",
    "features.cards.menu.desc": "Filter by category, search instantly, and add items to your cart.",
    "features.cards.order.title": "Order in one tap",
    "features.cards.order.desc": "Checkout via WhatsApp with a pre-filled message (works on mobile & desktop).",
    "features.cards.locations.title": "Locations & maps",
    "features.cards.locations.desc": "Find the nearest branch, tap-to-call, and open Google Maps directions.",

    "menu.title": "Menu",
    "menu.subtitle": "Browse categories, search items, and build your order.",
    "menu.searchLabel": "Search menu",
    "menu.searchPlaceholder": "Search (e.g., burger, chocolate, latte)…",
    "menu.categoriesLabel": "Menu categories",
    "menu.empty": "No items match your search. Try a different keyword or category.",
    "menu.card.viewDetailsAria": "View details for {name}",
    "menu.card.details": "Details",
    "menu.card.add": "Add",

    "dialog.itemDetails": "Menu item details",
    "dialog.cartTitle": "Your cart",
    "dialog.item.addToCart": "Add to Cart",
    "dialog.item.checkoutWhatsApp": "Checkout on WhatsApp",

    "category.all": "All",
    "category.meals": "Meals",
    "category.specials": "Specials",
    "category.desserts": "Desserts",
    "category.drinks": "Drinks",

    "badge.best_seller": "Best Seller",
    "badge.vegetarian": "Vegetarian",
    "badge.special": "Special",
    "badge.spicy": "Spicy",
    "badge.popular": "Popular",
    "badge.light": "Light",
    "badge.cold": "Cold",

    "locations.title": "Branches & Locations",
    "locations.subtitle": "Tap a phone number to call. Open maps for directions or view the embedded map.",
    "locations.directions": "Directions",
    "locations.viewMap": "View Map",
    "locations.mapTitle": "Map for {query}",

    "contact.title": "Contact & Complaints",
    "contact.subtitle": "Send feedback by email, or message us on WhatsApp—whichever is easier.",
    "contact.getInTouch": "Get in touch",
    "contact.labels.email": "Email",
    "contact.labels.phone": "Phone",
    "contact.labels.whatsapp": "WhatsApp",
    "contact.chat": "Chat with us",
    "contact.tipLabel": "Tip:",
    "contact.tipText": "You can edit menu items, branches, phone numbers, and links in",

    "contact.form.name": "Name",
    "contact.form.email": "Email",
    "contact.form.subject": "Subject",
    "contact.form.phoneOptional": "Phone (optional)",
    "contact.form.message": "Message",
    "contact.form.messagePlaceholder": "Tell us what happened and how we can help…",
    "contact.form.sendEmail": "Send Email",
    "contact.form.sendWhatsApp": "Send WhatsApp",
    "contact.form.finePrint":
      "Email sending opens your default mail app. WhatsApp opens a chat with a pre-filled message.",

    "contact.subjects.feedback": "Feedback",
    "contact.subjects.complaint": "Complaint",
    "contact.subjects.orderIssue": "Order Issue",
    "contact.subjects.catering": "Catering",
    "contact.subjects.other": "Other",

    "contact.status.openingWhatsApp": "Opening WhatsApp…",
    "contact.status.openingEmail": "Opening your email app…",

    "footer.tagline": "Modern comfort food with warm vibes.",
    "footer.backToTop": "Back to top",
    "footer.copyright": "© {year} {brand}. All rights reserved.",

    "cart.title": "Your Order",
    "cart.subtitle": "Review items and checkout via WhatsApp.",
    "cart.subtotal": "Subtotal",
    "cart.noteLabel": "Note",
    "cart.note": "Tax & delivery may apply.",
    "cart.checkout": "Checkout on WhatsApp",
    "cart.clear": "Clear",
    "cart.empty": "Your cart is empty. Add items from the menu to start your order.",
    "cart.each": "{price} each",
    "cart.decreaseQtyAria": "Decrease quantity for {name}",
    "cart.increaseQtyAria": "Increase quantity for {name}",

    "toast.addedToCart": "{name} added to cart",
    "toast.cartCleared": "Cart cleared",
    "toast.addItemsThenCheckout": "Add a few items to your cart, then checkout.",
    "toast.whatsappNotSet": "WhatsApp number not set. Update SITE.whatsappE164 in app.js.",

    "whatsapp.defaultMessage": "Hi! I'd like to place an order.",
    "whatsapp.orderIntro": "Hi! I'd like to order from {site}:",
    "whatsapp.subtotal": "Subtotal: {subtotal}",
    "whatsapp.name": "Name:",
    "whatsapp.pickupDelivery": "Pickup/Delivery:",
    "whatsapp.contactIntro": "Hi! I have a {subject} for {site}.",
    "whatsapp.contact.name": "Name: {name}",
    "whatsapp.contact.email": "Email: {email}",
    "whatsapp.contact.phone": "Phone: {phone}",

    "email.subject": "[{site}] {subject} — {name}",
    "email.body.name": "Name: {name}",
    "email.body.email": "Email: {email}",
    "email.body.phone": "Phone: {phone}",
    "email.body.subject": "Subject: {subject}",

    "noscript.message":
      "This page uses a small amount of JavaScript to power menu filters, cart, and WhatsApp checkout."
  },
  ar: {
    "meta.title": "زعفران وحجر | قائمة المطعم",
    "meta.description":
      "تصفّح قائمتنا، اكتشف الفروع عبر خرائط Google، وأرسل ملاحظاتك أو شكواك عبر البريد أو واتساب.",
    "meta.ogTitle": "زعفران وحجر — قائمة المطعم",
    "meta.ogDescription":
      "قائمة تفاعلية مع تصنيفات وسلة وإتمام طلب عبر واتساب وفروع مع خرائط ونموذج تواصل وشكاوى.",

    "site.brandName": "زعفران وحجر",

    "a11y.skipToContent": "تخطي إلى المحتوى",
    "a11y.brandHome": "زعفران وحجر (الرئيسية)",
    "a11y.openMenu": "فتح القائمة",
    "a11y.primaryNav": "التنقل الرئيسي",
    "a11y.cartItems": "عناصر السلة",
    "a11y.chatOnWhatsApp": "الدردشة على واتساب",
    "a11y.closeDialog": "إغلاق النافذة",
    "a11y.closeCart": "إغلاق السلة",

    "header.language": "اللغة",
    "header.cart": "السلة",
    "header.viewMenu": "عرض القائمة",

    "nav.home": "الرئيسية",
    "nav.menu": "القائمة",
    "nav.locations": "الفروع",
    "nav.contact": "تواصل",

    "hero.kicker": "طعام مريح عصري • طازج يوميًا",
    "hero.title": "أطباق دافئة. نكهات زاهية. بلا تعقيد.",
    "hero.subtitle":
      "تصفّح قائمتنا التفاعلية، جهّز طلبك، وأرسله بنقرة واحدة عبر واتساب. تفضّل البريد؟ استخدم نموذج التواصل والشكاوى في أي وقت.",
    "hero.cta.viewMenu": "عرض القائمة",
    "hero.cta.orderNow": "اطلب الآن",
    "hero.cta.contactUs": "تواصل معنا",
    "hero.highlightsLabel": "أبرز المزايا",
    "hero.points.pickup": "استلام سريع وتوصيل",
    "hero.points.specials": "عروض موسمية كل أسبوع",
    "hero.points.support": "دعم ودود للملاحظات",
    "hero.galleryLabel": "معرض الطعام",
    "hero.galleryAlt1": "برجر شهي مع بطاطس",
    "hero.galleryAlt2": "طاولة دافئة بأطباق للمشاركة",
    "hero.galleryAlt3": "سلطة طازجة بمكونات ملونة",

    "features.title": "مصمّم للشهية والراحة",
    "features.subtitle": "تصميم نظيف وبسيط بألوان دافئة—مُهيّأ للسرعة وسهولة الوصول وتعديل المحتوى لاحقًا.",
    "features.cards.menu.title": "قائمة تفاعلية",
    "features.cards.menu.desc": "فلتر حسب التصنيف، ابحث فورًا، وأضف العناصر إلى السلة.",
    "features.cards.order.title": "اطلب بنقرة واحدة",
    "features.cards.order.desc": "أكمل الطلب عبر واتساب برسالة جاهزة (يعمل على الجوال والكمبيوتر).",
    "features.cards.locations.title": "الفروع والخرائط",
    "features.cards.locations.desc": "اعثر على أقرب فرع، اضغط للاتصال، وافتح اتجاهات خرائط Google.",

    "menu.title": "القائمة",
    "menu.subtitle": "تصفّح التصنيفات، ابحث عن الأطباق، وأنشئ طلبك.",
    "menu.searchLabel": "ابحث في القائمة",
    "menu.searchPlaceholder": "ابحث (مثل: برجر، شوكولاتة، لاتيه)…",
    "menu.categoriesLabel": "تصنيفات القائمة",
    "menu.empty": "لا توجد عناصر مطابقة لبحثك. جرّب كلمة أو تصنيفًا مختلفًا.",
    "menu.card.viewDetailsAria": "عرض تفاصيل {name}",
    "menu.card.details": "تفاصيل",
    "menu.card.add": "إضافة",

    "dialog.itemDetails": "تفاصيل عنصر القائمة",
    "dialog.cartTitle": "سلتك",
    "dialog.item.addToCart": "أضف إلى السلة",
    "dialog.item.checkoutWhatsApp": "إتمام الطلب عبر واتساب",

    "category.all": "الكل",
    "category.meals": "الوجبات",
    "category.specials": "العروض",
    "category.desserts": "الحلويات",
    "category.drinks": "المشروبات",

    "badge.best_seller": "الأكثر مبيعًا",
    "badge.vegetarian": "نباتي",
    "badge.special": "مميز",
    "badge.spicy": "حار",
    "badge.popular": "الأكثر طلبًا",
    "badge.light": "خفيف",
    "badge.cold": "بارد",

    "locations.title": "الفروع والمواقع",
    "locations.subtitle": "اضغط على رقم الهاتف للاتصال. افتح الخرائط للاتجاهات أو اعرض الخريطة المدمجة.",
    "locations.directions": "الاتجاهات",
    "locations.viewMap": "عرض الخريطة",
    "locations.mapTitle": "خريطة {query}",

    "branches.downtown.name": "وسط المدينة",
    "branches.downtown.address": "123 شارع ماركت، سان فرانسيسكو، كاليفورنيا",
    "branches.downtown.hours": "الإثنين–الأحد • 11:00 ص – 10:00 م",
    "branches.riverside.name": "ضفاف النهر",
    "branches.riverside.address": "88 شارع ريفرسايد، سان خوسيه، كاليفورنيا",
    "branches.riverside.hours": "الإثنين–الخميس • 11:00 ص – 9:00 م • الجمعة–الأحد • 11:00 ص – 11:00 م",
    "branches.uptown.name": "الحيّ العلوي",
    "branches.uptown.address": "500 شارع أبتاون، أوكلاند، كاليفورنيا",
    "branches.uptown.hours": "الإثنين–الأحد • 12:00 م – 10:00 م",

    "contact.title": "التواصل والشكاوى",
    "contact.subtitle": "أرسل ملاحظاتك عبر البريد، أو راسلنا على واتساب—أيهما أسهل لك.",
    "contact.getInTouch": "تواصل معنا",
    "contact.labels.email": "البريد",
    "contact.labels.phone": "الهاتف",
    "contact.labels.whatsapp": "واتساب",
    "contact.chat": "راسلنا",
    "contact.tipLabel": "نصيحة:",
    "contact.tipText": "يمكنك تعديل عناصر القائمة والفروع وأرقام الهاتف والروابط في",

    "contact.form.name": "الاسم",
    "contact.form.email": "البريد الإلكتروني",
    "contact.form.subject": "الموضوع",
    "contact.form.phoneOptional": "الهاتف (اختياري)",
    "contact.form.message": "الرسالة",
    "contact.form.messagePlaceholder": "أخبرنا بما حدث وكيف يمكننا المساعدة…",
    "contact.form.sendEmail": "إرسال بريد",
    "contact.form.sendWhatsApp": "إرسال واتساب",
    "contact.form.finePrint": "إرسال البريد يفتح تطبيق البريد الافتراضي. واتساب يفتح محادثة برسالة جاهزة.",

    "contact.subjects.feedback": "ملاحظة",
    "contact.subjects.complaint": "شكوى",
    "contact.subjects.orderIssue": "مشكلة في الطلب",
    "contact.subjects.catering": "تموين",
    "contact.subjects.other": "أخرى",

    "contact.status.openingWhatsApp": "جاري فتح واتساب…",
    "contact.status.openingEmail": "جاري فتح تطبيق البريد…",

    "footer.tagline": "طعام مريح عصري بأجواء دافئة.",
    "footer.backToTop": "العودة للأعلى",
    "footer.copyright": "© {year} {brand}. جميع الحقوق محفوظة.",

    "cart.title": "طلبك",
    "cart.subtitle": "راجع العناصر وأكمل الطلب عبر واتساب.",
    "cart.subtotal": "الإجمالي الفرعي",
    "cart.noteLabel": "ملاحظة",
    "cart.note": "قد تُطبّق الضرائب ورسوم التوصيل.",
    "cart.checkout": "إتمام الطلب عبر واتساب",
    "cart.clear": "مسح",
    "cart.empty": "سلتك فارغة. أضف عناصر من القائمة لبدء طلبك.",
    "cart.each": "{price} للواحدة",
    "cart.decreaseQtyAria": "تقليل الكمية لـ {name}",
    "cart.increaseQtyAria": "زيادة الكمية لـ {name}",

    "toast.addedToCart": "تمت إضافة {name} إلى السلة",
    "toast.cartCleared": "تم مسح السلة",
    "toast.addItemsThenCheckout": "أضف بعض العناصر إلى السلة ثم أكمل الطلب.",
    "toast.whatsappNotSet": "رقم واتساب غير مضبوط. حدّث SITE.whatsappE164 في app.js.",

    "whatsapp.defaultMessage": "مرحبًا! أود إجراء طلب.",
    "whatsapp.orderIntro": "مرحبًا! أود الطلب من {site}:",
    "whatsapp.subtotal": "الإجمالي الفرعي: {subtotal}",
    "whatsapp.name": "الاسم:",
    "whatsapp.pickupDelivery": "استلام/توصيل:",
    "whatsapp.contactIntro": "مرحبًا! لدي {subject} لـ {site}.",
    "whatsapp.contact.name": "الاسم: {name}",
    "whatsapp.contact.email": "البريد: {email}",
    "whatsapp.contact.phone": "الهاتف: {phone}",

    "email.subject": "[{site}] {subject} — {name}",
    "email.body.name": "الاسم: {name}",
    "email.body.email": "البريد: {email}",
    "email.body.phone": "الهاتف: {phone}",
    "email.body.subject": "الموضوع: {subject}",

    "noscript.message":
      "تستخدم هذه الصفحة قدرًا بسيطًا من JavaScript لتشغيل فلاتر القائمة والسلة وإتمام الطلب عبر واتساب.",

    "menuItems.signature-burger.name": "برجر سماش سيغنتشر",
    "menuItems.signature-burger.desc": "قطعتان لحم، شيدر ذائب، مخلل، صوص المنزل، بريوش محمص.",
    "menuItems.signature-burger.alt": "برجر سماش مع بطاطس",
    "menuItems.chicken-sandwich.name": "ساندويتش دجاج مقرمش",
    "menuItems.chicken-sandwich.desc": "دجاج باللبن، كولسلو، عسل حار، بصل مخلل.",
    "menuItems.chicken-sandwich.alt": "ساندويتش دجاج مقرمش",
    "menuItems.pasta-alfredo.name": "مكرونة ألفريدو كريمية",
    "menuItems.pasta-alfredo.desc": "صوص بارميزان كريمي ناعم، ثوم، فلفل مجروش، أعشاب.",
    "menuItems.pasta-alfredo.alt": "طبق مكرونة كريمي",
    "menuItems.salmon-bowl.name": "بول سلمون بالحمضيات",
    "menuItems.salmon-bowl.desc": "سلمون مشوي، أرز ياسمين، أفوكادو، خيار، صوص حمضيات.",
    "menuItems.salmon-bowl.alt": "وعاء أرز بالسلمون",
    "menuItems.garden-salad.name": "سلطة الحديقة المقرمشة",
    "menuItems.garden-salad.desc": "خضار موسمية، ذرة مشوية، طماطم، فيتا، تتبيلة ليمون.",
    "menuItems.garden-salad.alt": "سلطة طازجة في وعاء",
    "menuItems.chef-special-ribs.name": "ضلوع باربكيو مطهية ببطء",
    "menuItems.chef-special-ribs.desc": "ضلوع طرية، صوص مدخن، سلطة خاصة، بطاطس.",
    "menuItems.chef-special-ribs.alt": "ضلوع باربكيو على طبق",
    "menuItems.truffle-fries.name": "بطاطس ترافل بالبارميزان",
    "menuItems.truffle-fries.desc": "بطاطس مقرمشة، زيت ترافل، بارميزان، ثوم معمر، آيولي الثوم.",
    "menuItems.truffle-fries.alt": "بطاطس ترافل",
    "menuItems.spicy-wings.name": "أجنحة حارة لزجة",
    "menuItems.spicy-wings.desc": "صوص حار، سمسم، بصل أخضر، تقدم مع رانش.",
    "menuItems.spicy-wings.alt": "أجنحة دجاج حارة",
    "menuItems.steak-butter.name": "ستيك بزبدة الأعشاب",
    "menuItems.steak-butter.desc": "ستيك طري، زبدة أعشاب، خضار مشوية، تشيميتشوري.",
    "menuItems.steak-butter.alt": "ستيك بزبدة الأعشاب",
    "menuItems.soup-of-day.name": "شوربة اليوم",
    "menuItems.soup-of-day.desc": "اسألنا عن شوربة اليوم—تقدم مع خبز دافئ.",
    "menuItems.soup-of-day.alt": "وعاء شوربة",
    "menuItems.chocolate-cake.name": "كيك شوكولاتة سائل",
    "menuItems.chocolate-cake.desc": "قلب دافئ، آيس كريم فانيليا، رشة كاكاو.",
    "menuItems.chocolate-cake.alt": "حلى شوكولاتة",
    "menuItems.cheesecake.name": "تشيز كيك نيويورك",
    "menuItems.cheesecake.desc": "تشيز كيك كريمي، صوص توت، قاعدة بسكويت.",
    "menuItems.cheesecake.alt": "قطعة تشيز كيك",
    "menuItems.tiramisu.name": "تيراميسو كلاسيكي",
    "menuItems.tiramisu.desc": "طبقات بالإسبريسو، كريمة ماسكاربوني، كاكاو.",
    "menuItems.tiramisu.alt": "حلى تيراميسو",
    "menuItems.ice-cream.name": "سكوب آيس كريم منزلي",
    "menuItems.ice-cream.desc": "فانيليا أو شوكولاتة أو فراولة. اسأل عن نكهات الموسم.",
    "menuItems.ice-cream.alt": "كرات آيس كريم",
    "menuItems.fruit-parfait.name": "بارفيه فواكه وزبادي",
    "menuItems.fruit-parfait.desc": "زبادي يوناني، عسل، جرانولا، فواكه طازجة.",
    "menuItems.fruit-parfait.alt": "بارفيه زبادي",
    "menuItems.espresso.name": "إسبريسو",
    "menuItems.espresso.desc": "شوت غني وقوي—مثالي وحده أو مع الحلوى.",
    "menuItems.espresso.alt": "فنجان إسبريسو",
    "menuItems.iced-latte.name": "لاتيه مثلج",
    "menuItems.iced-latte.desc": "إسبريسو بارد مع حليب كريمي ورغوة خفيفة.",
    "menuItems.iced-latte.alt": "لاتيه مثلج في كوب",
    "menuItems.sparkling-lemonade.name": "ليمونادة فوارة",
    "menuItems.sparkling-lemonade.desc": "ليمون طازج، حلاوة خفيفة، لمسة فوارة.",
    "menuItems.sparkling-lemonade.alt": "ليمونادة فوارة",
    "menuItems.mint-tea.name": "شاي بالنعناع",
    "menuItems.mint-tea.desc": "أوراق نعناع طازجة، يقدم ساخنًا مع عسل اختياري.",
    "menuItems.mint-tea.alt": "كوب شاي",
    "menuItems.berry-smoothie.name": "سموثي توت",
    "menuItems.berry-smoothie.desc": "توت مشكل، زبادي، ولمسة حمضيات.",
    "menuItems.berry-smoothie.alt": "سموثي توت"
  }
};

// EN: Replaces {placeholders} inside translation strings.
// AR: تستبدل {المتغيرات} داخل نصوص الترجمة.
// Example/مثال: "Hello {name}" + { name: "Ali" } => "Hello Ali"
function interpolate(template, vars = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ""));
}

// EN: "Maybe translate" — returns null if the key doesn't exist in the current language.
// AR: "ترجمة اختيارية" — تعيد null إذا لم يكن المفتاح موجودًا في اللغة الحالية.
function tMaybe(key, vars) {
  const langDict = I18N[state.lang] || I18N.en;
  const template = langDict && Object.prototype.hasOwnProperty.call(langDict, key) ? langDict[key] : undefined;
  if (typeof template !== "string") return null;
  return vars ? interpolate(template, vars) : template;
}

// EN: Main translate function — falls back to English, then returns the key if still missing.
// AR: دالة الترجمة الأساسية — تعود للإنجليزية كبديل، ثم تعيد اسم المفتاح إذا لم توجد ترجمة.
function t(key, vars) {
  const langDict = I18N[state.lang] || I18N.en;
  const template =
    (langDict && Object.prototype.hasOwnProperty.call(langDict, key) ? langDict[key] : undefined) ?? I18N.en[key];
  if (typeof template !== "string") return key;
  return vars ? interpolate(template, vars) : template;
}

// EN: Updates <title> and meta tags for SEO/social sharing based on the selected language.
// AR: تحديث <title> ووسوم الميتا (SEO ومشاركة السوشيال) حسب اللغة المختارة.
function applyMetaTranslations() {
  document.title = t("meta.title");
  const desc = document.querySelector('meta[name="description"]');
  desc?.setAttribute("content", t("meta.description"));
  const ogTitle = document.querySelector('meta[property="og:title"]');
  ogTitle?.setAttribute("content", t("meta.ogTitle"));
  const ogDesc = document.querySelector('meta[property="og:description"]');
  ogDesc?.setAttribute("content", t("meta.ogDescription"));
}

// EN: Applies translations to elements that declare translation keys via data attributes.
// AR: يطبق الترجمات على العناصر التي تحتوي مفاتيح ترجمة عبر data attributes.
//
// Used attributes (EN/AR):
// - data-i18n="key"              => sets textContent
// - data-i18n-attr="attr:key,..." => sets attributes like aria-label/placeholder
// - AR: data-i18n للنصوص و data-i18n-attr لسمات مثل aria-label و placeholder
function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key) return;
    el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const spec = String(el.getAttribute("data-i18n-attr") || "");
    for (const part of spec.split(",")) {
      const chunk = part.trim();
      if (!chunk) continue;
      const idx = chunk.indexOf(":");
      if (idx === -1) continue;
      const attr = chunk.slice(0, idx).trim();
      const key = chunk.slice(idx + 1).trim();
      if (!attr || !key) continue;
      el.setAttribute(attr, t(key));
    }
  });

  applyMetaTranslations();
  renderFooterCopyright();
}

// EN: Renders footer copyright line using the current language and current year.
// AR: يعرض حقوق النشر في الفوتر حسب اللغة والسنة الحالية.
function renderFooterCopyright() {
  const el = $("#footerCopyright");
  if (!el) return;
  const year = new Date().getFullYear();
  el.textContent = t("footer.copyright", { year, brand: t("site.brandName") });
}

// EN: Updates the language toggle buttons (pressed state).
// AR: تحديث أزرار تبديل اللغة (حالة التفعيل).
function updateLangToggleUI() {
  document.querySelectorAll(".lang-toggle__btn[data-lang]").forEach((btn) => {
    const lang = btn.getAttribute("data-lang");
    const active = lang === state.lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

// EN: Checks the user's OS setting for reduced motion (accessibility).
// AR: يتحقق من إعداد تقليل الحركة في النظام (إتاحة/Accessibility).
function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// EN: Promise-based delay utility (used for smooth language switch animation).
// AR: دالة تأخير بالـ Promise (تُستخدم في حركة تبديل اللغة).
function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

// EN: Normalizes and validates a language code (only allows SUPPORTED_LANGS).
// AR: توحيد والتحقق من كود اللغة (يسمح فقط بـ SUPPORTED_LANGS).
function normalizeLang(lang) {
  const val = String(lang || "").toLowerCase().trim();
  return SUPPORTED_LANGS.includes(val) ? val : null;
}

// EN: Reads the saved language from localStorage (may fail in private mode).
// AR: قراءة اللغة المحفوظة من localStorage (قد تفشل في وضع التصفح الخاص).
function getSavedLang() {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    return null;
  }
}

// EN: Saves language to localStorage.
// AR: حفظ اللغة في localStorage.
function saveLang(lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {}
}

// EN: Uses the browser language to pick a default (Arabic browsers start with "ar").
// AR: يستخدم لغة المتصفح لاختيار الافتراضي (متصفح عربي يبدأ بـ "ar").
function getDefaultLang() {
  const nav = String(navigator.language || "").toLowerCase();
  return nav.startsWith("ar") ? "ar" : "en";
}

// EN: Sets UI language, updates <html lang/dir>, and re-renders translated content.
// AR: يغيّر لغة الواجهة، ويحدث خصائص <html lang/dir>، ويعيد عرض المحتوى المترجم.
//
// Options (EN/AR):
// - persist: saves choice in localStorage
// - animate: adds a short transition unless reduced-motion is enabled
// - force: re-apply even if same language
async function setLanguage(lang, { persist = true, animate = true, force = false } = {}) {
  const next = normalizeLang(lang);
  if (!next) return;
  if (!force && next === state.lang) return;

  const root = document.documentElement;
  const applyNow = () => {
    state.lang = next;
    root.lang = next;
    root.dir = next === "ar" ? "rtl" : "ltr";
    updateLangToggleUI();
    applyTranslations();
    rerenderForLanguage();
  };

  if (animate && !prefersReducedMotion()) {
    root.classList.add("is-lang-switching");
    await wait(110);
    applyNow();
    await wait(20);
    root.classList.remove("is-lang-switching");
  } else {
    applyNow();
  }

  if (persist) saveLang(next);
}

// EN: Initializes language on first load (saved preference -> browser default -> "en").
// AR: تهيئة اللغة عند أول تحميل (المحفوظة -> لغة المتصفح -> "en").
function initLanguage() {
  const saved = normalizeLang(getSavedLang());
  const lang = saved || getDefaultLang();
  state.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  updateLangToggleUI();
  applyTranslations();
}

// EN: Returns a translated label for a menu category (e.g., "meals" -> "Meals"/"الوجبات").
// AR: يعيد اسم التصنيف مترجمًا (مثل "meals" -> "Meals" / "الوجبات").
function getCategoryLabel(category) {
  const key = `category.${category}`;
  return t(key);
}

// EN: Returns a translated badge label (e.g., "spicy" -> "Spicy"/"حار").
// AR: يعيد نص الشارة مترجمًا (مثل "spicy" -> "Spicy" / "حار").
function getBadgeLabel(badgeKey) {
  if (!badgeKey) return "";
  return t(`badge.${badgeKey}`);
}

// EN: Returns translated label for the contact form subject.
// AR: يعيد ترجمة "موضوع" نموذج التواصل.
function getSubjectLabel(subjectKey) {
  return t(`contact.subjects.${subjectKey}`);
}

// EN: Menu item name with optional per-item translation override.
// AR: اسم عنصر القائمة مع إمكانية استبداله بترجمة خاصة بكل عنصر.
function getMenuItemName(item) {
  return tMaybe(`menuItems.${item.id}.name`) || item.name;
}

// EN: Menu item description with optional per-item translation override.
// AR: وصف عنصر القائمة مع إمكانية استبداله بترجمة خاصة.
function getMenuItemDescription(item) {
  return tMaybe(`menuItems.${item.id}.desc`) || item.description;
}

// EN: Image alt text with optional per-item translation override.
// AR: نص alt للصورة مع إمكانية استبداله بترجمة خاصة.
function getMenuItemAlt(item) {
  return tMaybe(`menuItems.${item.id}.alt`) || item.alt || item.name;
}

// EN: Branch text override (used mainly for Arabic via I18N keys: branches.<id>.*).
// AR: استبدال نصوص الفرع (يُستخدم غالبًا للعربية عبر مفاتيح I18N: branches.<id>.*).
function getBranchText(branch, field) {
  if (!branch?.id) return null;
  return tMaybe(`branches.${branch.id}.${field}`);
}

// EN: Picks the default WhatsApp message based on current language (falls back to SITE.defaultWhatsAppMessage).
// AR: يختار رسالة واتساب الافتراضية حسب اللغة الحالية (مع بديل من SITE.defaultWhatsAppMessage).
function getDefaultWhatsAppMessage() {
  const fallback = SITE.defaultWhatsAppMessage || "";
  if (state.lang === "en") return fallback || t("whatsapp.defaultMessage");
  return tMaybe("whatsapp.defaultMessage") || fallback;
}

// EN: Re-renders UI pieces that depend on translations (after language change).
// AR: يعيد عرض الأجزاء التي تعتمد على الترجمة (بعد تغيير اللغة).
function rerenderForLanguage() {
  applySiteLinks();
  renderFooterCopyright();
  renderLocations();
  renderChips();
  renderMenu();
  renderCart();

  const itemDialog = $("#itemDialog");
  const itemDialogOpen = Boolean(itemDialog && (itemDialog.open || itemDialog.hasAttribute("open")));
  if (itemDialogOpen && state.activeItemId) {
    const item = MENU_ITEMS.find((i) => i.id === state.activeItemId);
    if (item) renderItemDialog(item, { open: false });
  }
}

// EN: Formats money using the current language and SITE.currency.
// AR: تنسيق العملة حسب اللغة الحالية و SITE.currency.
function formatMoney(value) {
  return new Intl.NumberFormat(state.lang, {
    style: "currency",
    currency: SITE.currency
  }).format(value);
}

// EN: Formats numbers for the current language (e.g., Arabic numerals when "ar").
// AR: تنسيق الأرقام حسب اللغة (قد تظهر أرقام عربية عند "ar").
function formatNumber(value) {
  return new Intl.NumberFormat(state.lang).format(value);
}

function normalizeTel(value) {
  const raw = String(value || "").trim();
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  return (raw.startsWith("+") ? "+" : "") + digits;
}

// EN: Builds the WhatsApp deep link (wa.me) with a pre-filled message.
// AR: يبني رابط واتساب (wa.me) مع رسالة جاهزة.
//
// Safe edit (EN/AR):
// - Changing SITE.whatsappE164 affects ALL WhatsApp links in the site.
// - AR: تغيير SITE.whatsappE164 سيؤثر على جميع روابط واتساب في الموقع.
function buildWhatsAppUrl(text) {
  const number = String(SITE.whatsappE164 || "").replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

// EN: Opens Google Maps in a new tab for a branch query/address.
// AR: يفتح خرائط Google في تبويب جديد بناءً على استعلام/عنوان الفرع.
function buildMapsUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

// EN: Builds an embeddable Google Maps iframe URL for a branch query/address.
// AR: يبني رابط iframe لدمج خريطة Google بناءً على استعلام/عنوان الفرع.
function buildMapsEmbedUrl(query) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

// EN: Small temporary notification (bottom center).
// AR: إشعار صغير مؤقت (أسفل منتصف الصفحة).
function toast(message) {
  const toastEl = $("#toast");
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("is-showing");
  window.clearTimeout(toastEl._t);
  toastEl._t = window.setTimeout(() => toastEl.classList.remove("is-showing"), 2200);
}

// EN: Returns the list of categories for the category chips (includes "all").
// AR: يعيد قائمة التصنيفات لأزرار الفلترة (وتشمل "all").
function getCategories() {
  const fromItems = [...new Set(MENU_ITEMS.map((i) => i.category))];
  return ["all", ...fromItems];
}

// EN: Filters menu items based on selected category + search query.
// AR: يفلتر عناصر القائمة حسب التصنيف المختار + نص البحث.
function getFilteredItems() {
  const q = state.query.trim().toLowerCase();
  return MENU_ITEMS.filter((item) => {
    const categoryOk = state.category === "all" || item.category === state.category;
    if (!categoryOk) return false;
    if (!q) return true;
    return `${getMenuItemName(item)} ${getMenuItemDescription(item)}`.toLowerCase().includes(q);
  });
}

// EN: Returns total number of items in the cart (sum of quantities).
// AR: يعيد إجمالي عدد العناصر في السلة (مجموع الكميات).
function cartCount() {
  let total = 0;
  for (const qty of state.cart.values()) total += qty;
  return total;
}

// EN: Calculates the cart subtotal (price × quantity).
// AR: يحسب الإجمالي الفرعي للسلة (السعر × الكمية).
function cartSubtotal() {
  let total = 0;
  for (const [id, qty] of state.cart.entries()) {
    const item = MENU_ITEMS.find((i) => i.id === id);
    if (!item) continue;
    total += item.price * qty;
  }
  return total;
}

// EN: Persists the cart to localStorage so the cart survives refresh.
// AR: يحفظ السلة في localStorage حتى تبقى بعد تحديث الصفحة.
function saveCart() {
  try {
    localStorage.setItem("ss_cart", JSON.stringify([...state.cart.entries()]));
  } catch {}
}

// EN: Loads cart data from localStorage (if available).
// AR: تحميل بيانات السلة من localStorage (إن وجدت).
function loadCart() {
  try {
    const raw = localStorage.getItem("ss_cart");
    if (!raw) return;
    const entries = JSON.parse(raw);
    if (!Array.isArray(entries)) return;
    state.cart = new Map(entries.filter((e) => Array.isArray(e) && e.length === 2));
  } catch {}
}

// EN: Updates the cart badge number in the header.
// AR: تحديث رقم السلة في الهيدر.
function setCartBadge() {
  const badge = $("#cartBadge");
  if (!badge) return;
  badge.textContent = formatNumber(cartCount());
}

// EN: Opens a <dialog> (uses showModal when supported).
// AR: يفتح عنصر <dialog> (يستخدم showModal عند توفره).
function openDialog(dialog) {
  if (!dialog) return;
  if (dialog.hasAttribute("open")) return;
  if (typeof dialog.showModal === "function") {
    try {
      dialog.showModal();
      return;
    } catch {}
  }
  dialog.setAttribute("open", "");
  document.documentElement.classList.add("has-dialog");
}

// EN: Closes a <dialog> (uses close when supported).
// AR: يغلق عنصر <dialog> (يستخدم close عند توفره).
function closeDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.close === "function") {
    try {
      dialog.close();
    } catch {
      dialog.removeAttribute("open");
    }
  } else {
    dialog.removeAttribute("open");
  }

  if (!document.querySelector("dialog[open]")) {
    document.documentElement.classList.remove("has-dialog");
  }
}

function renderChips() {
  const chipsEl = $("#categoryChips");
  if (!chipsEl) return;

  // EN: Rebuild the chip row from scratch each time for a simple, reliable UI update.
  // AR: إعادة بناء أزرار الفلترة بالكامل في كل مرة لتحديث واجهة بسيط وموثوق.
  chipsEl.innerHTML = "";
  for (const category of getCategories()) {
    const count = category === "all" ? MENU_ITEMS.length : MENU_ITEMS.filter((i) => i.category === category).length;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `chip ${category === state.category ? "is-active" : ""}`;
    button.dataset.category = category;

    const label = document.createElement("span");
    label.textContent = getCategoryLabel(category);

    const countEl = document.createElement("span");
    countEl.className = "chip-count";
    countEl.textContent = formatNumber(count);

    button.append(label, countEl);
    chipsEl.append(button);
  }
}

// EN: IntersectionObserver used for "reveal on scroll" animations.
// AR: IntersectionObserver لتأثير "الظهور عند التمرير".
function makeRevealObserver() {
  if (makeRevealObserver._observer) return makeRevealObserver._observer;

  if (typeof IntersectionObserver !== "function") {
    const obs = {
      observe(el) {
        el.classList.add("is-visible");
      },
      unobserve() {},
      disconnect() {}
    };
    makeRevealObserver._observer = obs;
    return obs;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    },
    { threshold: 0.12 }
  );
  makeRevealObserver._observer = obs;
  return obs;
}

// EN: Renders menu cards (based on current filters) into #menuGrid.
// AR: يعرض بطاقات القائمة (حسب الفلاتر الحالية) داخل #menuGrid.
function renderMenu() {
  const grid = $("#menuGrid");
  if (!grid) return;

  const items = getFilteredItems();
  grid.innerHTML = "";

  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = t("menu.empty");
    grid.append(empty);
    return;
  }

  for (const item of items) {
    const itemName = getMenuItemName(item);
    const itemDesc = getMenuItemDescription(item);

    const card = document.createElement("article");
    card.className = "menu-card reveal";
    card.dataset.id = item.id;

    const mediaButton = document.createElement("button");
    mediaButton.type = "button";
    mediaButton.className = "menu-card__media";
    mediaButton.dataset.action = "open-item";
    mediaButton.setAttribute("aria-label", t("menu.card.viewDetailsAria", { name: itemName }));

    if (item.badge) {
      const badge = document.createElement("span");
      badge.className = "menu-card__badge";
      badge.textContent = getBadgeLabel(item.badge);
      mediaButton.append(badge);
    }

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = getMenuItemAlt(item);
    img.width = 900;
    img.height = 675;
    img.loading = "lazy";
    img.decoding = "async";
    mediaButton.append(img);

    const body = document.createElement("div");
    body.className = "menu-card__body";

    const top = document.createElement("div");
    top.className = "menu-card__top";

    const title = document.createElement("h3");
    title.className = "menu-card__title";
    title.textContent = itemName;

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = formatMoney(item.price);

    top.append(title, price);

    const desc = document.createElement("p");
    desc.className = "menu-card__desc";
    desc.textContent = itemDesc;

    const actions = document.createElement("div");
    actions.className = "menu-card__actions";

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "btn-mini";
    detailsBtn.dataset.action = "open-item";
    detailsBtn.textContent = t("menu.card.details");

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn-mini primary";
    addBtn.dataset.action = "add-to-cart";
    addBtn.textContent = t("menu.card.add");

    actions.append(detailsBtn, addBtn);

    body.append(top, desc, actions);
    card.append(mediaButton, body);
    grid.append(card);
  }

  requestAnimationFrame(() => {
    const observer = makeRevealObserver();
    grid.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  });
}

// EN: Builds the order message text that will be sent to WhatsApp.
// AR: يبني نص رسالة الطلب التي سيتم إرسالها إلى واتساب.
function buildOrderText() {
  if (!state.cart.size) return getDefaultWhatsAppMessage();

  const lines = [];
  lines.push(t("whatsapp.orderIntro", { site: t("site.brandName") }));
  lines.push("");
  for (const [id, qty] of state.cart.entries()) {
    const item = MENU_ITEMS.find((i) => i.id === id);
    if (!item) continue;
    const itemName = getMenuItemName(item);
    const lineTotal = item.price * qty;
    lines.push(`${formatNumber(qty)}× ${itemName} — ${formatMoney(lineTotal)}`);
  }
  lines.push("");
  lines.push(t("whatsapp.subtotal", { subtotal: formatMoney(cartSubtotal()) }));
  lines.push(t("whatsapp.name"));
  lines.push(t("whatsapp.pickupDelivery"));
  return lines.join("\n");
}

// EN: Renders the item details dialog (image, name, description, price, actions).
// AR: يعرض نافذة تفاصيل العنصر (الصورة، الاسم، الوصف، السعر، الأزرار).
function renderItemDialog(item, { open = true } = {}) {
  const body = $("#itemDialogBody");
  const dialog = $("#itemDialog");
  if (!body || !dialog) return;

  // EN: Remember which item is open so we can re-render it after language switch.
  // AR: حفظ العنصر المفتوح لإعادة عرضه بعد تغيير اللغة.
  state.activeItemId = item.id;
  body.innerHTML = "";

  const media = document.createElement("div");
  media.className = "dialog-media";

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = getMenuItemAlt(item);
  img.width = 1000;
  img.height = 800;
  img.loading = "lazy";
  img.decoding = "async";

  media.append(img);

  const content = document.createElement("div");
  content.className = "dialog-content";

  const title = document.createElement("h3");
  title.textContent = getMenuItemName(item);

  const desc = document.createElement("p");
  desc.className = "muted";
  desc.textContent = getMenuItemDescription(item);

  const price = document.createElement("div");
  price.className = "price";
  price.style.fontSize = "1.2rem";
  price.textContent = formatMoney(item.price);

  const actions = document.createElement("div");
  actions.className = "dialog-actions";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "btn btn-primary";
  addBtn.dataset.action = "add-to-cart";
  addBtn.dataset.id = item.id;
  addBtn.textContent = t("dialog.item.addToCart");

  const orderBtn = document.createElement("button");
  orderBtn.type = "button";
  orderBtn.className = "btn btn-accent";
  orderBtn.dataset.action = "checkout-whatsapp";
  orderBtn.textContent = t("dialog.item.checkoutWhatsApp");

  actions.append(addBtn, orderBtn);
  content.append(title, desc, price, actions);

  const wrap = document.createElement("div");
  wrap.className = "dialog__body";
  wrap.append(media, content);
  body.append(wrap);

  if (open) openDialog(dialog);
}

// EN: Renders the branches/locations section with phone + directions + optional embedded map.
// AR: يعرض قسم الفروع/المواقع مع الهاتف والاتجاهات وخيار إظهار خريطة مدمجة.
function renderLocations() {
  const grid = $("#locationsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  for (const branch of SITE.branches) {
    const branchName = getBranchText(branch, "name") || branch.name;
    const branchAddress = getBranchText(branch, "address") || branch.address;
    const branchHours = getBranchText(branch, "hours") || branch.hours;

    const card = document.createElement("article");
    card.className = "location-card reveal";

    const title = document.createElement("h3");
    title.textContent = branchName;

    const address = document.createElement("p");
    address.className = "muted";
    address.textContent = branchAddress;

    const meta = document.createElement("div");
    meta.className = "location-meta";

    const phone = document.createElement("a");
    phone.className = "link";
    const tel = normalizeTel(branch.phoneE164);
    phone.href = tel ? `tel:${tel}` : "#";
    phone.textContent = branch.phoneDisplay;

    const hours = document.createElement("div");
    hours.className = "muted";
    hours.textContent = branchHours;

    meta.append(phone, hours);

    const actions = document.createElement("div");
    actions.className = "location-actions";

    const directions = document.createElement("a");
    directions.className = "btn-mini";
    directions.href = buildMapsUrl(branch.mapQuery);
    directions.target = "_blank";
    directions.rel = "noopener";
    directions.textContent = t("locations.directions");

    const viewMap = document.createElement("button");
    viewMap.type = "button";
    viewMap.className = "btn-mini primary";
    viewMap.dataset.action = "toggle-map";
    viewMap.textContent = t("locations.viewMap");

    actions.append(directions, viewMap);

    const mapShell = document.createElement("div");
    mapShell.className = "map-shell";
    mapShell.hidden = true;
    mapShell.dataset.query = branch.mapQuery;

    card.append(title, address, meta, actions, mapShell);
    grid.append(card);
  }

  requestAnimationFrame(() => {
    const observer = makeRevealObserver();
    grid.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  });
}

function renderCart() {
  const itemsEl = $("#cartItems");
  const subtotalEl = $("#cartSubtotal");
  if (!itemsEl || !subtotalEl) return;

  // EN: Clear existing content before rendering the current cart state.
  // AR: مسح المحتوى الحالي قبل إعادة عرض حالة السلة.
  itemsEl.innerHTML = "";

  if (!state.cart.size) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = t("cart.empty");
    itemsEl.append(empty);
    subtotalEl.textContent = formatMoney(0);
    return;
  }

  for (const [id, qty] of state.cart.entries()) {
    const item = MENU_ITEMS.find((i) => i.id === id);
    if (!item) continue;
    const itemName = getMenuItemName(item);

    const row = document.createElement("div");
    row.className = "cart-item";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = getMenuItemAlt(item);
    img.loading = "lazy";
    img.decoding = "async";

    const meta = document.createElement("div");
    meta.className = "cart-item__meta";

    const title = document.createElement("div");
    title.className = "cart-item__title";
    title.textContent = itemName;

    const line = document.createElement("div");
    line.className = "muted";
    line.textContent = t("cart.each", { price: formatMoney(item.price) });

    meta.append(title, line);

    const controls = document.createElement("div");
    controls.className = "qty";

    const dec = document.createElement("button");
    dec.type = "button";
    dec.dataset.action = "dec";
    dec.dataset.id = id;
    dec.textContent = "−";
    dec.setAttribute("aria-label", t("cart.decreaseQtyAria", { name: itemName }));

    const value = document.createElement("span");
    value.className = "qty-value";
    value.textContent = formatNumber(qty);

    const inc = document.createElement("button");
    inc.type = "button";
    inc.dataset.action = "inc";
    inc.dataset.id = id;
    inc.textContent = "+";
    inc.setAttribute("aria-label", t("cart.increaseQtyAria", { name: itemName }));

    controls.append(dec, value, inc);

    row.append(img, meta, controls);
    itemsEl.append(row);
  }

  subtotalEl.textContent = formatMoney(cartSubtotal());
}

// EN: Adds 1 quantity of a menu item into the cart.
// AR: إضافة عنصر للسلة بكمية 1.
function addToCart(id) {
  const item = MENU_ITEMS.find((i) => i.id === id);
  if (!item) return;

  state.cart.set(id, (state.cart.get(id) || 0) + 1);
  saveCart();
  setCartBadge();
  renderCart();
  toast(t("toast.addedToCart", { name: getMenuItemName(item) }));
}

// EN: Adjusts quantity up/down for a cart item. Removes item when quantity reaches 0.
// AR: تعديل الكمية بالزيادة/النقصان. حذف العنصر عند وصول الكمية إلى 0.
function adjustQty(id, delta) {
  const current = state.cart.get(id) || 0;
  const next = current + delta;
  if (next <= 0) state.cart.delete(id);
  else state.cart.set(id, next);
  saveCart();
  setCartBadge();
  renderCart();
}

// EN: Clears all cart items.
// AR: مسح جميع عناصر السلة.
function clearCart() {
  state.cart.clear();
  saveCart();
  setCartBadge();
  renderCart();
  toast(t("toast.cartCleared"));
}

// EN: Opens WhatsApp checkout in a new tab/window with the order text.
// AR: يفتح إتمام الطلب عبر واتساب في تبويب/نافذة جديدة مع نص الطلب.
function checkoutWhatsApp() {
  const url = buildWhatsAppUrl(buildOrderText());
  if (!url) {
    toast(t("toast.whatsappNotSet"));
    return;
  }
  window.open(url, "_blank", "noopener");
}

// EN: Opens the user's email client with a pre-filled subject/body (mailto).
// AR: يفتح تطبيق البريد لدى المستخدم برسالة وعنوان جاهزين (mailto).
//
// Note (EN/AR):
// - This does NOT send email automatically; it relies on the user's email app.
// - AR: هذا لا يرسل البريد تلقائيًا؛ يعتمد على تطبيق البريد عند المستخدم.
function sendContactEmail(payload) {
  const subjectLabel = getSubjectLabel(payload.subject);
  const subject = t("email.subject", { site: t("site.brandName"), subject: subjectLabel, name: payload.name });
  const body = [
    t("email.body.name", { name: payload.name }),
    t("email.body.email", { email: payload.email }),
    payload.phone ? t("email.body.phone", { phone: payload.phone }) : null,
    t("email.body.subject", { subject: subjectLabel }),
    "",
    payload.message
  ]
    .filter(Boolean)
    .join("\n");

  const url = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = url;
}

// EN: Opens WhatsApp with a pre-filled message for feedback/complaints.
// AR: يفتح واتساب برسالة جاهزة للملاحظات/الشكاوى.
function sendContactWhatsApp(payload) {
  const subjectLabel = getSubjectLabel(payload.subject);
  const lines = [
    t("whatsapp.contactIntro", { subject: subjectLabel, site: t("site.brandName") }),
    "",
    t("whatsapp.contact.name", { name: payload.name }),
    t("whatsapp.contact.email", { email: payload.email }),
    payload.phone ? t("whatsapp.contact.phone", { phone: payload.phone }) : null,
    "",
    payload.message
  ]
    .filter(Boolean)
    .join("\n");

  const url = buildWhatsAppUrl(lines);
  if (!url) {
    toast(t("toast.whatsappNotSet"));
    return;
  }
  window.open(url, "_blank", "noopener");
}

// EN: Reads and normalizes form values from the contact form.
// AR: يقرأ قيم نموذج التواصل ويقوم بتنظيفها (trim).
function readContactForm(form) {
  const fd = new FormData(form);
  return {
    name: String(fd.get("name") || "").trim(),
    email: String(fd.get("email") || "").trim(),
    phone: String(fd.get("phone") || "").trim(),
    subject: String(fd.get("subject") || "feedback").trim(),
    message: String(fd.get("message") || "").trim()
  };
}

function wireGlobalActions() {
  // EN: Central click handler using data-action attributes in HTML.
  // AR: معالج نقرات مركزي يعتمد على data-action داخل HTML.
  //
  // Important (EN/AR):
  // - If you change any `data-action` value in index.html, update the matching logic here.
  // - AR: إذا غيّرت أي قيمة `data-action` في index.html يجب تعديل المطابقة هنا.
  document.addEventListener("click", (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;

    if (document.documentElement.classList.contains("has-dialog") && !target.closest("dialog")) {
      const open = $("dialog[open]");
      if (open) {
        e.preventDefault();
        closeDialog(open);
        return;
      }
    }

    const actionEl = target.closest("[data-action]");
    const action = actionEl?.getAttribute("data-action");
    if (!action) return;

    if (actionEl.tagName === "A") {
      e.preventDefault();
    }

    if (action === "set-lang") {
      // EN: Language toggle buttons (EN/AR).
      // AR: أزرار تبديل اللغة (EN/AR).
      const lang = actionEl.getAttribute("data-lang");
      if (!lang) return;
      void setLanguage(lang);
      return;
    }

    if (action === "toggle-nav") {
      // EN: Mobile navigation open/close.
      // AR: فتح/إغلاق قائمة التنقل في الموبايل.
      const header = $(".site-header");
      const open = header?.getAttribute("data-nav-open") === "true";
      header?.setAttribute("data-nav-open", open ? "false" : "true");
      const toggle = $("[data-action='toggle-nav']");
      toggle?.setAttribute("aria-expanded", open ? "false" : "true");
      return;
    }

    if (action === "open-cart") {
      // EN: Open the cart dialog.
      // AR: فتح نافذة السلة.
      const dialog = $("#cartDialog");
      renderCart();
      openDialog(dialog);
      return;
    }

    if (action === "order-now") {
      // EN: Hero "Order Now" => opens cart, and if empty scrolls user to the Menu.
      // AR: زر "اطلب الآن" => يفتح السلة، وإن كانت فارغة ينقل المستخدم إلى قسم القائمة.
      const dialog = $("#cartDialog");
      renderCart();
      openDialog(dialog);
      if (!state.cart.size) {
        const menu = $("#menu");
        menu?.scrollIntoView({ behavior: "smooth", block: "start" });
        toast(t("toast.addItemsThenCheckout"));
      }
      return;
    }

    if (action === "close-dialog") {
      // EN: Close whichever dialog the user clicked the close button in.
      // AR: إغلاق النافذة التي ضغط المستخدم زر الإغلاق داخلها.
      const dialog = target.closest("dialog");
      if (dialog) closeDialog(dialog);
      return;
    }

    if (action === "open-item") {
      // EN: Open item details dialog (from card image or "Details").
      // AR: فتح نافذة تفاصيل العنصر (من الصورة أو زر "تفاصيل").
      const card = target.closest("[data-id]");
      const id = card?.getAttribute("data-id");
      const item = MENU_ITEMS.find((i) => i.id === id);
      if (!item) return;
      renderItemDialog(item);
      return;
    }

    if (action === "add-to-cart") {
      // EN: Add item to cart (from card or item dialog).
      // AR: إضافة عنصر للسلة (من البطاقة أو نافذة التفاصيل).
      const explicitId = actionEl.getAttribute("data-id");
      const card = target.closest("[data-id]");
      const id = explicitId || card?.getAttribute("data-id");
      if (!id) return;
      addToCart(id);
      return;
    }

    if (action === "checkout-whatsapp") {
      // EN: Open WhatsApp checkout.
      // AR: فتح إتمام الطلب عبر واتساب.
      checkoutWhatsApp();
      return;
    }

    if (action === "clear-cart") {
      // EN: Clear cart.
      // AR: مسح السلة.
      clearCart();
      return;
    }

    if (action === "inc" || action === "dec") {
      // EN: Quantity controls inside cart rows.
      // AR: أزرار زيادة/نقصان الكمية داخل السلة.
      const id = actionEl.getAttribute("data-id");
      if (!id) return;
      adjustQty(id, action === "inc" ? 1 : -1);
      return;
    }

    if (action === "toggle-map") {
      // EN: Lazily load the Google Maps iframe only when user requests it (faster initial load).
      // AR: تحميل خريطة Google فقط عند الطلب (لتسريع تحميل الصفحة).
      const card = target.closest(".location-card");
      const shell = card?.querySelector(".map-shell");
      if (!shell) return;
      const nowHidden = !shell.hidden;
      if (nowHidden) {
        shell.hidden = true;
        return;
      }
      shell.hidden = false;
      if (!shell.querySelector("iframe")) {
        const query = shell.dataset.query || "";
        const iframe = document.createElement("iframe");
        iframe.src = buildMapsEmbedUrl(query);
        iframe.loading = "lazy";
        iframe.referrerPolicy = "no-referrer-when-downgrade";
        iframe.title = t("locations.mapTitle", { query });
        shell.append(iframe);
      }
      return;
    }

    if (action === "open-whatsapp") {
      // EN: Floating WhatsApp button.
      // AR: زر واتساب العائم.
      const url = buildWhatsAppUrl(getDefaultWhatsAppMessage());
      if (!url) {
        toast(t("toast.whatsappNotSet"));
        return;
      }
      window.open(url, "_blank", "noopener");
      return;
    }

    if (action === "send-whatsapp") {
      // EN: Contact form "Send WhatsApp" button.
      // AR: زر "إرسال واتساب" داخل نموذج التواصل.
      const form = $("#contactForm");
      const status = $("#formStatus");
      if (!form) return;
      if (!form.reportValidity()) return;
      const payload = readContactForm(form);
      sendContactWhatsApp(payload);
      if (status) status.textContent = t("contact.status.openingWhatsApp");
    }
  });

  // EN: Escape closes the currently open dialog.
  // AR: زر Escape يغلق النافذة المفتوحة.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = $("dialog[open]");
    if (!open) return;
    closeDialog(open);
  });

  // EN: Clicking on the backdrop (outside the dialog panel) closes the dialog.
  // AR: الضغط على الخلفية (خارج محتوى النافذة) يغلق النافذة.
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target !== dialog) return;
      closeDialog(dialog);
    });
  });
}

function wireMenuControls() {
  const chipsEl = $("#categoryChips");
  const searchEl = $("#menuSearch");

  // EN: Category chip clicks update the category filter then re-render the menu.
  // AR: الضغط على التصنيفات يغير الفلتر ثم يعيد عرض القائمة.
  chipsEl?.addEventListener("click", (e) => {
    const btn = e.target instanceof Element ? e.target.closest("button[data-category]") : null;
    const category = btn?.getAttribute("data-category");
    if (!category) return;
    state.category = category;
    renderChips();
    renderMenu();
  });

  // EN: Live search: re-renders as the user types.
  // AR: بحث فوري: يعيد العرض أثناء الكتابة.
  searchEl?.addEventListener("input", () => {
    state.query = String(searchEl.value || "");
    renderMenu();
  });
}

function wireContactForm() {
  const form = $("#contactForm");
  const status = $("#formStatus");
  if (!form) return;

  // EN: Submit => open mail client with pre-filled message (mailto).
  // AR: إرسال النموذج => فتح تطبيق البريد برسالة جاهزة (mailto).
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const payload = readContactForm(form);
    sendContactEmail(payload);
    if (status) status.textContent = t("contact.status.openingEmail");
  });
}

function applySiteLinks() {
  // EN: Applies SITE config to the contact links and social icons.
  // AR: يطبق إعدادات SITE على روابط التواصل وأيقونات السوشيال.
  const emailEl = $("#siteEmail");
  if (emailEl) {
    emailEl.textContent = SITE.email;
    emailEl.href = `mailto:${SITE.email}`;
  }

  const phoneEl = $("#sitePhone");
  if (phoneEl) {
    phoneEl.textContent = SITE.phoneDisplay;
    const tel = normalizeTel(SITE.phoneE164);
    phoneEl.href = tel ? `tel:${tel}` : "#";
  }

  const waEl = $("#siteWhatsApp");
  if (waEl) {
    const url = buildWhatsAppUrl(getDefaultWhatsAppMessage());
    waEl.href = url || "#";
    waEl.style.pointerEvents = url ? "auto" : "none";
    waEl.style.opacity = url ? "1" : "0.55";
  }

  document.querySelectorAll("[data-social]").forEach((a) => {
    const key = a.getAttribute("data-social");
    const href = key ? SITE.social[key] : null;
    if (!href || href === "#") {
      // EN: If link is missing, disable the icon visually and prevent clicks.
      // AR: إذا لم يوجد رابط، يتم تعطيل الأيقونة ومنع النقر.
      a.setAttribute("aria-disabled", "true");
      a.style.opacity = "0.4";
      a.style.pointerEvents = "none";
      return;
    }
    a.href = href;
  });
}

function initReveal() {
  // EN: Start observing all elements with .reveal for scroll animations.
  // AR: بدء مراقبة عناصر .reveal لتأثيرات الظهور عند التمرير.
  const obs = makeRevealObserver();
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

function initYear() {
  // EN: The footer year is rendered via translations (so we re-use the same helper).
  // AR: سنة الفوتر تُعرض عبر الترجمة، لذلك نستخدم نفس الدالة.
  renderFooterCopyright();
}

function init() {
  // EN: App bootstrap (runs once on page load).
  // AR: تهيئة التطبيق (تعمل مرة واحدة عند تحميل الصفحة).
  initLanguage();
  loadCart();
  setCartBadge();
  applySiteLinks();
  initYear();
  renderLocations();
  renderChips();
  renderMenu();
  renderCart();
  wireGlobalActions();
  wireMenuControls();
  wireContactForm();
  initReveal();
}

// EN: Entry point.
// AR: نقطة البداية.
init();
