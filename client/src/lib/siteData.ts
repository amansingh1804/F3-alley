export type Brand = {
  name: string;
  slug: string;
  cuisine: string;
  category: string;
  description: string;
  location: string;
  image: string;
  accent: string;
  preliminary?: boolean;
  logo: string;
  openingHours?: string;
  signatureItems?: string;
  priceRange?: string;
  vegNonVeg?: string;
  dineIn?: string;
  instagram?: string;
  contact?: string;
  specialOffers?: string;
  menuLink?: string;
  zomatoLink?: string;
  swiggyLink?: string;
  websiteLink?: string;
};


export type Dish = {
  name: string;
  brand: string;
  category: string;
  note: string;
  image: string;
  price: string;
};

export type EventItem = {
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  tag: string;
};

export const navItems = [
  { label: "The Alley", href: "/about" },
  { label: "Amenities", href: "/#amenities" },
  { label: "Brands", href: "/brands" },
  { label: "What's on", href: "/events" },
];

const brandImages = [
  "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1100&q=85",
];

const createBrand = (data: Partial<Brand> & { name: string; slug: string; cuisine: string; category: string; description: string; location: string; imageIndex: number; logo: string }): Brand => ({
  ...data,
  image: `/brand_assets/${data.slug}-food.jpg`,
  accent: "#e75f43",
  preliminary: false,
  logo: data.logo,
});

export const brands: Brand[] = [
  createBrand({
    name: "WOW! MOMO", slug: "wow-momo", cuisine: "Tibetan, Momos", category: "Fast Food", description: "Wow! Momo specializes in momos and innovative dumpling variations.", location: "GF 4", imageIndex: 0, logo: "/logos/wow-momo.png", openingHours: "10 AM to 3 AM", signatureItems: "Chicken Darjeeling and Chicken Himalaya Momo", priceRange: "₹99 to ₹300", vegNonVeg: "Both Vegetarian and Non-Vegetarian", dineIn: "All Available"
  }),
  createBrand({
    name: "WOW! CHINA", slug: "wow-china", cuisine: "Fast Food, Chinese", category: "Fast Food", description: "Wow! China offers delicious Asian-inspired fast food including noodles, rice bowls, and starters.", location: "GF 4", imageIndex: 0, logo: "/logos/wow-china.png", openingHours: "10 AM to 3 AM", signatureItems: "Khou suey, Chicken Lollipop", priceRange: "₹99 to ₹300", vegNonVeg: "Both Vegetarian and Non-Vegetarian", dineIn: "All Available"
  }),
  createBrand({
    name: "CAFÉ HONEYMAN", slug: "cafe-honeyman", cuisine: "Food and Beverage", category: "Desserts", description: "Cafe Honeyman focuses entirely on zero refined sugar products sweetened with pure natural honey.", location: "FF 6", imageIndex: 5, logo: "/logos/honeyman.png", openingHours: "11 AM to 11 PM", signatureItems: "Exotic Ice Creams, Burgers, Waffles", priceRange: "₹200 to ₹600", vegNonVeg: "Both Vegetarian and Non-Vegetarian", dineIn: "All Available", instagram: "https://www.instagram.com/honeymancafe_bengaluru", contact: "+91 9886426595", zomatoLink: "https://www.zomato.com/bangalore/cafe-honeyman-bommasandra-bangalore/order", swiggyLink: "https://www.swiggy.com/city/bangalore/cafe-honeyman-neeladri-nagar-electronic-city-rest1420129", specialOffers: "Combos Happy hours on weekdays up to 25% Off"
  }),
  createBrand({
    name: "NUTRAHIVE", slug: "nutrahive", cuisine: "Healthy Food, Continental", category: "Healthy Food", description: "NutraHive offers a thoughtfully curated menu of flavor-driven, nutritious options.", location: "FF 4", imageIndex: 10, logo: "/logos/nutrahive.png", openingHours: "11 AM to 11 PM", signatureItems: "Chicken steak with creamy garlic sauce, One-Pan Veggie Pasta, Avocado Bliss Toast, Smoked Paneer and Apple Salad", priceRange: "₹99 to ₹299", vegNonVeg: "Both Vegetarian and Non-Vegetarian", dineIn: "All Available", menuLink: "https://www.nutrahive.co/menu", zomatoLink: "https://www.zomato.com/bangalore/nutrahive-1-electronic-city-bangalore", swiggyLink: "https://www.swiggy.com/city/bangalore/nutrahive-electronic-city-rest1423081", instagram: "https://www.instagram.com/nutrahive.co/", contact: "+91 6309717817"
  }),
  createBrand({
    name: "A DOUGH COOKIE", slug: "a-dough-cookie", cuisine: "Cookies and Desserts", category: "Desserts", description: "Freshly baked in small batches using premium ingredients, delivering rich flavours and soft textures.", location: "GF 7", imageIndex: 6, logo: "/logos/a-dough-cookie.png", openingHours: "11 AM to 11 PM", signatureItems: "Skillet cookie with softy and cookie tins", priceRange: "₹60 to ₹1800", vegNonVeg: "Vegetarian", dineIn: "All Available", websiteLink: "https://www.adoughcookie.com/", zomatoLink: "https://zomato.onelink.me/xqzv/fxsq1q37", swiggyLink: "https://www.swiggy.com/menu/1403330?source=sharing"
  }),
  createBrand({
    name: "BASKIN ROBBINS", slug: "baskin-robbins", cuisine: "Ice-creams, deserts, sundaes", category: "Desserts", description: "The world's largest chain of ice-cream specialty shops, famous for its iconic “31 flavors” concept.", location: "GF 1", imageIndex: 7, logo: "/logos/baskin-robbins.jpg", openingHours: "11 AM to 12 PM", signatureItems: "More than 35 flavors, cheesecake sundaes, brownie sundaes, sizzling brownies, tiramisu cheesecake, roll cakes, celebration ice-cream cakes, waffle sundaes, fruit cream sundaes, hot fudge toppings", priceRange: "Starts from ₹76", vegNonVeg: "100% Veg", dineIn: "All Available", zomatoLink: "https://zomato.onelink.me/xqzv/eabwr52e", swiggyLink: "https://www.swiggy.com/menu/1104729?source=sharing", instagram: "https://www.instagram.com/baskinrobbinsin?stkn=bGFoMnBpb3UxZHg4", contact: "8049585142", specialOffers: "1. Any sundaes at rs 150 on every month 15th. 2. 31% discount on 31th of every month. 3. BR reward program"
  }),
  createBrand({
    name: "PATTIKATTAN BIRIYANI", slug: "pattikattan-biriyani", cuisine: "SOUTH INDIAN CUISINE", category: "Biryani", description: "Authentic Tamil Nadu style food in Bangalore.", location: "SHOP 6", imageIndex: 9, logo: "/logos/pattikattan-biriyani.png", openingHours: "12 PM to 11 PM", signatureItems: "CHETTINADU STARTERS, DINDIGUL BIRIYANI, MADURAI PAROTTA VARITIES", priceRange: "₹250 to ₹400", vegNonVeg: "Veg & Non-Vegetarian", dineIn: "All Available", menuLink: "https://drive.google.com/drive/folders/1ZRbMQ8ECnIz5ZmAHF6WJ-DxOSAa2wM9H?usp=sharing", zomatoLink: "https://www.zomato.com/bangalore/pattikattan-biryani-electronic-city-bangalore/order", swiggyLink: "https://www.swiggy.com/menu/1372890?source=sharing", instagram: "https://www.instagram.com/pattikattanbiriyani/?hl=en", contact: "+91 80953 77803", specialOffers: "EXTRA 5% DISCOUNT FOR ROYALTY CARD HOLDER"
  }),
  createBrand({
    name: "CHAI BLISS", slug: "chai-bliss", cuisine: "Chai, Snacks & North Indian", category: "Café / Coffee", description: "Chai Bliss outlet serving chai, bubble tea, snacks, Maggi, sandwiches and North Indian food items.", location: "F3 Alley", imageIndex: 1, logo: "/logos/chai-bliss.png", openingHours: "8:00 AM to 11:00 PM", signatureItems: "Dum Chai, Ginger Jasmine Boba Tea, Kiwi Strawberry Boba Tea, Mango Peach Boba Tea, Plain Maggi, Cheese Maggi, Veg Cheese Maggi, Veggie Feast Sandwich", priceRange: "₹20 to ₹129", vegNonVeg: "Only Vegetarian", dineIn: "All Available", websiteLink: "https://ownly.food/app/brand/BR440051", contact: "8328856009"
  }),
  createBrand({
    name: "NATRAJ CHOLE BHATURE", slug: "natraj-chole-bhature", cuisine: "North Indian", category: "North Indian", description: "Popular North Indian vegetarian food outlet known for Delhi-style chole bhature.", location: "GF 8", imageIndex: 8, logo: "/logos/natraj-chole-bhature.jpg", openingHours: "9:00 AM to 10:00 PM", signatureItems: "Chole Bhature & Sweet Lassi", priceRange: "₹45 to ₹260", vegNonVeg: "Vegetarian", dineIn: "All Available", zomatoLink: "https://www.zomato.com/bangalore/natraj-chole-bhature-1-electronic-city-bangalore/order", swiggyLink: "https://www.swiggy.com/city/bangalore/natraj-chole-bhature-electronic-city-rest1424617", instagram: "https://www.instagram.com/natrajcholebhature?stkn=emZtM3NpOW94Y3do", contact: "7019063120"
  }),
  createBrand({
    name: "BOOM PIZZA", slug: "boom-pizza", cuisine: "PIZZA, GARLIC BREADS", category: "Pizza", description: "Neapolitan wood fired pizza.", location: "G 11", imageIndex: 2, logo: "/logos/boom-pizza.png", openingHours: "11:30 AM to 12:00 AM", signatureItems: "VERDURE PIZZA, MEAT LOVERS PIZZA, PANEER BUTTER MASALA PIZZA, OG PEPPERONI PIZZA", priceRange: "₹99 onwards", vegNonVeg: "Both Veg and Non Veg", dineIn: "All Available", contact: "9663395781"
  }),
  createBrand({
    name: "HALWAII", slug: "halwaii", cuisine: "Sweets, Snacks, Savories", category: "Sweets & snacks", description: "Halwaii – Taste of Kolkata in Silicon Valley.", location: "GF 3", imageIndex: 11, logo: "/logos/halwaii-logo.png", openingHours: "9:00 AM to 10:30 PM", signatureItems: "Sweets, Snacks, Savories, Tandoor", priceRange: "Price on Request", vegNonVeg: "Vegetarian", dineIn: "All Available", swiggyLink: "https://swiggy.com", instagram: "https://instagram.com/Halwaiicafe.blr", contact: "+91 9900006256", specialOffers: "Everything is at special launch price"
  }),
  createBrand({
    name: "BAO", slug: "bao", cuisine: "Pan Asian", category: "Asian", description: "Fluffy Soft Bao's made fresh with Fillings and Toppings that are indulgent and delicious.", location: "GF 9", imageIndex: 3, logo: "/logos/bao-bao.jpg", openingHours: "11 AM to 11 PM", signatureItems: "Dynamite Chicken Bao, Spicy Dan Noodles, Fudgy Boost, Korean Spicy Tenders", priceRange: "₹200 to ₹350", vegNonVeg: "Vegetarian & Non-Vegetarian", dineIn: "All Available", menuLink: "https://drive.google.com/file/d/1By-E3u4cB_xEKpJME-dOrbC3vMNakpN3/view?usp=drive_link", swiggyLink: "https://www.swiggy.com/direct/brand/41648?source=swiggy-direct&subSource=generic", instagram: "https://www.instagram.com/baobao.in?stkn=MjA2cW5mY3pvdWd3", contact: "+91-99168 67801, +91-95002 39208", specialOffers: "Happy Hours : 12pm - 6pm (Mon-Thurs), Wings Thursday"
  }),
  createBrand({
    name: "WUNDER WAFFLE ST.", slug: "wunder-waffle-st", cuisine: "Dessert, Continental, Waffles", category: "Desserts", description: "Your go-to destination for sweet cravings and refreshing brews!", location: "GF 09", imageIndex: 4, logo: "/logos/wunder-waffle-st.jpg", openingHours: "12:00 PM to 11:00 PM", signatureItems: "Oreo Cookie Crumble Waffle, Belgium Hazelnut Chocolate Waffle, Espresso Bubble Tea, Mango Popping Boba", priceRange: "₹150 to ₹300", vegNonVeg: "Vegetarian & Vegan Options", dineIn: "Dine-In, Takeaway & Home Delivery", menuLink: "https://drive.google.com/file/d/1vMbbGbyChWbuJlaeGpylSS55rSAhpzVL/view?usp=drive_link", swiggyLink: "https://www.swiggy.com/menu/1373429?source=sharing", instagram: "https://www.instagram.com/wunderwafflest.in?stkn=ODI5b2xkejBoYWVk", contact: "+91-99168 67801, +91-95002 39208", specialOffers: "Happy Hours : 12pm - 6pm (Mon-Thurs), Popping Wednesday, Bubbly Monday"
  }),
];

const foodImages = [brandImages[0], brandImages[1], brandImages[2], brandImages[4], brandImages[6], brandImages[10]];
const listedDish = (name: string, brand: string, category: string, brandSlug: string, price: string): Dish => ({
  name,
  brand,
  category,
  note: "Signature Item",
  image: `/brand_assets/${brandSlug}-food.jpg`,
  price,
});

export const dishes: Dish[] = [
  listedDish("Khou suey", "WOW! CHINA", "Chinese", "wow-china", "₹99-₹300"),
  listedDish("Chicken Darjeeling Momo", "WOW! MOMO", "Tibetan", "wow-momo", "₹99-₹300"),
  listedDish("Exotic Ice Creams", "CAFÉ HONEYMAN", "Desserts", "cafe-honeyman", "₹200-₹600"),
  listedDish("Chicken steak with creamy garlic sauce", "NUTRAHIVE", "Healthy Food", "nutrahive", "₹99-₹299"),
  listedDish("Skillet cookie with softy", "A DOUGH COOKIE", "Desserts", "a-dough-cookie", "₹60-₹1800"),
  listedDish("Ice Cream", "BASKIN ROBBINS", "Desserts", "baskin-robbins", "₹76+"),
  listedDish("Dum Chai", "CHAI BLISS", "Café / Coffee", "chai-bliss", "₹20-₹129"),
  listedDish("Chole Bhature", "NATRAJ CHOLE BHATURE", "North Indian", "natraj-chole-bhature", "₹45-₹260"),
  listedDish("Verdure Pizza", "BOOM PIZZA", "Pizza", "boom-pizza", "₹99+"),
];

export const events: EventItem[] = [
  {
    title: "Acoustic Friday Nights",
    date: "Every Friday",
    time: "7:00 PM - 10:00 PM",
    tag: "Live Music",
    location: "Main Stage Area",
    image: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Amp%202.jpg",
    description: "Start your weekend right with live acoustic performances from local artists. Grab a drink and your favorite food, and enjoy the vibe."
  },
  {
    title: "Big Screen Match Day",
    date: "Saturday Nights",
    time: "8:00 PM Onwards",
    tag: "Sports Screening",
    location: "The Alley Courtyard",
    image: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Amp%205.png",
    description: "Watch the biggest football and cricket matches live on our massive screens. The energy is electric!"
  },
  {
    title: "Mid-week Retro Arcade",
    date: "Every Wednesday",
    time: "5:00 PM - 11:00 PM",
    tag: "Gaming & Fun",
    location: "Arcade Zone",
    image: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/DSC03685.JPG?tr=orig-true",
    description: "Challenge your friends to classic retro games. High scores of the night win free desserts from participating brands!"
  }
];

export const offers: { title: string; note: string; label: string; color: string }[] = [
  { title: "Student Thursdays", note: "Show your valid college ID and get a flat 15% discount across all food stalls.", label: "15% OFF", color: "pink" },
  { title: "Midnight Cravings", note: "Grab a 1+1 deal on select desserts from A Dough Cookie and Baskin Robbins after 10 PM.", label: "1+1 DEAL", color: "lime" },
  { title: "Lunch Combo", note: "Special express lunch bowls starting at just ₹149 from Wow! China and Wow! Momo.", label: "₹149 ONLY", color: "orange" },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  tag: string;
  category: "Amphitheater" | "Food Court" | "Walk" | "Decor" | "Others";
  location: string;
  timeOfDay: string;
  tall?: boolean;
  wide?: boolean;
  caption: string;
  likes: number;
}

export const gallery: GalleryPhoto[] = [
  // ===================== AMPHITHEATER =====================
  {
    id: "amp-1",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Amp%201.jpg",
    alt: "F3 Alley Amphitheater stepped arena",
    title: "The Grand Amphitheater",
    tag: "Amphitheater",
    category: "Amphitheater",
    location: "Open-Air Deck · Level 1",
    timeOfDay: "Evening Vibe",
    tall: false,
    wide: true,
    caption: "Multi-tiered stadium seating built for live concerts, match screenings, and vibrant community nights.",
    likes: 64
  },
  {
    id: "amp-2",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Amp%202.jpg",
    alt: "Amphitheater view towards stage and seating tiers",
    title: "Stage & Tiered Seating",
    tag: "Stage View",
    category: "Amphitheater",
    location: "Culture Deck · Central Stage",
    timeOfDay: "Golden Hour",
    tall: true,
    wide: false,
    caption: "Panoramic vantage point looking across the amphitheater tiers under Bengaluru's pleasant evening breeze.",
    likes: 58
  },
  {
    id: "amp-3",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Amp%203.jpg",
    alt: "Amphitheater architectural canopy structure",
    title: "Canopy & Acoustic Architecture",
    tag: "Architecture",
    category: "Amphitheater",
    location: "Amphitheater Pavilion",
    timeOfDay: "Twilight",
    tall: false,
    wide: true,
    caption: "Tensile acoustic canopy framing the amphitheater space for both sunny afternoons and starry night shows.",
    likes: 72
  },
  {
    id: "amp-4",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Amp%204.jpg",
    alt: "Casual terraced seating on amphitheater steps",
    title: "Terraced Gathering Steps",
    tag: "Community",
    category: "Amphitheater",
    location: "Lower Amphitheater Deck",
    timeOfDay: "Dusk",
    tall: false,
    wide: false,
    caption: "Informal terraced steps where friends lounge, share street bites, and enjoy the ambient vibe.",
    likes: 49
  },
  {
    id: "amp-5",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Amp%205.png",
    alt: "Amphitheater illuminated under nighttime lights",
    title: "Night Screenings & Glow",
    tag: "Night Lights",
    category: "Amphitheater",
    location: "Amphitheater Arena",
    timeOfDay: "Night",
    tall: true,
    wide: false,
    caption: "Warm illumination lighting up the amphitheater tiers during lively sports matches and outdoor cinema.",
    likes: 83
  },

  // ===================== FOOD COURT =====================
  {
    id: "area-1",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Area1.jpg?tr=orig-true",
    alt: "Vibrant food court dining avenue",
    title: "Food Court Promenade",
    tag: "Food Court",
    category: "Food Court",
    location: "Main Food Court · Ground Floor",
    timeOfDay: "Lunch & Dinner",
    tall: false,
    wide: true,
    caption: "A lively food hall promenade lined with confirmed regional and global street food favorites.",
    likes: 91
  },
  {
    id: "area-2",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Area2.jpg?tr=orig-true",
    alt: "Open-concept dining deck and food hall",
    title: "Central Dining Hall",
    tag: "Dining Deck",
    category: "Food Court",
    location: "Food Court Pavilion",
    timeOfDay: "Dinner Rush",
    tall: false,
    wide: false,
    caption: "Expansive communal seating designed for lingering meals, family dinners, and quick bites.",
    likes: 76
  },
  {
    id: "area-3",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Area3.jpg?tr=orig-true",
    alt: "Food stalls and culinary counters",
    title: "Brand Counters & Flavours",
    tag: "Culinary Line-up",
    category: "Food Court",
    location: "Food Court Avenue",
    timeOfDay: "All Day",
    tall: true,
    wide: false,
    caption: "A diverse collection of specialty counters serving dumplings, gourmet pizzas, wraps, and coffees.",
    likes: 84
  },
  {
    id: "area-4",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Area4.png",
    alt: "Courtyard outdoor dining tables",
    title: "Alfresco Courtyard Dining",
    tag: "Outdoor Dining",
    category: "Food Court",
    location: "Courtyard Deck",
    timeOfDay: "Golden Hour",
    tall: false,
    wide: true,
    caption: "Open-air dining tables bathed in natural light, ideal for relaxing afternoons with friends.",
    likes: 67
  },
  {
    id: "area-5",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Area5.png",
    alt: "Mezzanine dining deck overview",
    title: "Mezzanine Dining View",
    tag: "Mezzanine Deck",
    category: "Food Court",
    location: "Level 1 Overlook",
    timeOfDay: "Evening Lights",
    tall: true,
    wide: false,
    caption: "Elevated dining terrace overlooking the active hubbub of the alley with sweeping views.",
    likes: 59
  },
  {
    id: "area-6",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Area6.png",
    alt: "Cozy corner dining and quick bite seating",
    title: "Quick-Bite Nook",
    tag: "Café Seating",
    category: "Food Court",
    location: "West Food Arcade",
    timeOfDay: "Afternoon",
    tall: false,
    wide: false,
    caption: "Cozy café tables designed for solo breaks, remote work, or quick artisanal desserts.",
    likes: 52
  },
  {
    id: "area-7",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Area7.png",
    alt: "Culinary promenade at dusk",
    title: "Flavours Boulevard",
    tag: "Street Food",
    category: "Food Court",
    location: "Food Court Promenade",
    timeOfDay: "Twilight",
    tall: true,
    wide: false,
    caption: "The evening comes alive as hot steam, fresh spices, and sweet aromas fill the promenade.",
    likes: 77
  },
  {
    id: "area-8",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Area8.png",
    alt: "Communal long tables in dining court",
    title: "Long Table Dining",
    tag: "Communal Hall",
    category: "Food Court",
    location: "Central Food Court",
    timeOfDay: "Dinner Gathering",
    tall: false,
    wide: true,
    caption: "Generously sized shared tables making it easy for large groups to order across multiple brands.",
    likes: 68
  },
  {
    id: "area-9",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Area9.png",
    alt: "Evening lights and vibrant dining crowd",
    title: "Nightfall Dining Energy",
    tag: "Night Scene",
    category: "Food Court",
    location: "Food Court Terrace",
    timeOfDay: "Late Evening",
    tall: false,
    wide: false,
    caption: "Buzzing evening crowds enjoying Bangalore's pleasant weather accompanied by delicious treats.",
    likes: 89
  },
  {
    id: "area-10",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Area10.png",
    alt: "Interactive food stations and counter fronts",
    title: "Open Kitchen Counters",
    tag: "Kitchens",
    category: "Food Court",
    location: "East Dining Wing",
    timeOfDay: "Service Hours",
    tall: true,
    wide: false,
    caption: "Live counters offering transparent views of artisanal food prep and handcrafted beverages.",
    likes: 62
  },

  // ===================== WALK =====================
  {
    id: "walk-1",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/walk%201.jpg",
    alt: "Illuminated promenade walkway through the alley",
    title: "The Main Walkway",
    tag: "Promenade",
    category: "Walk",
    location: "Central Promenade",
    timeOfDay: "Twilight Walk",
    tall: true,
    wide: false,
    caption: "Lushly lit pathway guiding visitors between the food court, amphitheater, and recreation decks.",
    likes: 71
  },
  {
    id: "walk-2",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/walk%202.png",
    alt: "Garden walkway with lush botanical borders",
    title: "The Garden Pathway",
    tag: "Garden Path",
    category: "Walk",
    location: "Green Courtyard Trail",
    timeOfDay: "Evening Breeze",
    tall: false,
    wide: true,
    caption: "A serene garden walk flanked by native greenery and subtle amber foot-lights.",
    likes: 65
  },

  // ===================== DECOR =====================
  {
    id: "decor-1",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/1.png",
    alt: "Custom artistic decor installation",
    title: "Artistic Design Installation",
    tag: "Installations",
    category: "Decor",
    location: "Central Atrium",
    timeOfDay: "Evening Ambience",
    tall: false,
    wide: false,
    caption: "Signature visual features blending industrial metalwork with warm, playful lighting.",
    likes: 58
  },
  {
    id: "decor-2-jpg",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/2.jpg?tr=orig-true",
    alt: "Warm decorative pendant lighting",
    title: "Amber Glow Lighting",
    tag: "Lighting",
    category: "Decor",
    location: "Lounge Deck",
    timeOfDay: "Night Atmosphere",
    tall: false,
    wide: true,
    caption: "Suspended luminaires casting a cozy, golden warmth over the intimate seating corners.",
    likes: 63
  },
  {
    id: "decor-2-png",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/2.png",
    alt: "Textured wall finishes and architectural decor",
    title: "Architectural Textures",
    tag: "Textures",
    category: "Decor",
    location: "Indoor Mezzanine",
    timeOfDay: "Afternoon Light",
    tall: true,
    wide: false,
    caption: "Subtle tactile textures, wood slat accents, and clean structural geometries.",
    likes: 47
  },
  {
    id: "decor-3",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/3.png",
    alt: "Hanging botanical greenery decor",
    title: "Botanical Plant Accents",
    tag: "Botanical",
    category: "Decor",
    location: "Courtyard Pergola",
    timeOfDay: "Golden Hour",
    tall: false,
    wide: false,
    caption: "Hanging ferns and climbing vines bringing nature straight into urban architecture.",
    likes: 69
  },
  {
    id: "decor-4",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/4.png",
    alt: "Cozy interior decor corner",
    title: "The Lounge Corner",
    tag: "Interior",
    category: "Decor",
    location: "Verdant Nook",
    timeOfDay: "Evening",
    tall: true,
    wide: false,
    caption: "A welcoming pocket with cozy seats and ambient lighting made for slowing down.",
    likes: 54
  },
  {
    id: "decor-dsc3680",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/DSC03680.JPG?tr=orig-true",
    alt: "Terrace seating with stylish ambient decor",
    title: "Terrace Lounge Ambiance",
    tag: "Terrace Decor",
    category: "Decor",
    location: "Upper Terrace Deck",
    timeOfDay: "Evening Lights",
    tall: false,
    wide: true,
    caption: "Chic terrace furniture under amber festoon lights with a panoramic open view.",
    likes: 73
  },
  {
    id: "decor-dsc3685",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/DSC03685.JPG?tr=orig-true",
    alt: "Neon signage and arcade gaming decor",
    title: "Neon Signs & Arcade Energy",
    tag: "Neon Decor",
    category: "Decor",
    location: "Arcade Arena",
    timeOfDay: "Night Buzz",
    tall: true,
    wide: false,
    caption: "Electric neon glows and retro arcade lights setting the mood for friendly games and late nights.",
    likes: 88
  },
  {
    id: "decor-dsc3692",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/DSC03692.JPG?tr=orig-true",
    alt: "Slate stone fountain and zen decor feature",
    title: "Zen Slate & Flora Feature",
    tag: "Zen Decor",
    category: "Decor",
    location: "Inner Sanctuary",
    timeOfDay: "Sunset Calm",
    tall: false,
    wide: false,
    caption: "Slate stone masonry and illuminated focal decor providing a tranquil retreat inside the alley.",
    likes: 56
  },

  // ===================== OTHERS =====================
  {
    id: "outside",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/outside.png",
    alt: "F3 Alley entrance gate and facade",
    title: "Main Entrance & Facade",
    tag: "Facade",
    category: "Others",
    location: "Neeladri Road Entrance",
    timeOfDay: "Exterior View",
    tall: false,
    wide: true,
    caption: "The front entrance and illuminated facade welcoming visitors off Neeladri Road into F3 Alley.",
    likes: 92
  },
  {
    id: "raw-dsc3645",
    src: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/DSC03645.JPG?tr=orig-true",
    alt: "Wide architectural overview of F3 Alley complex",
    title: "The Multi-Level Arena",
    tag: "Architecture",
    category: "Others",
    location: "Full Complex Overview",
    timeOfDay: "Daylight",
    tall: true,
    wide: false,
    caption: "Expansive multi-level perspective showing how dining, culture, and recreation seamlessly interlink.",
    likes: 67
  }
];

export type AmenitySubcategory = {
  title: string;
  description: string;
};

export type Amenity = {
  id: string;
  number: string;
  title: string;
  tag: string;
  purpose: string;
  activities: string;
  targetAudience: string;
  detailsToConfirm: string[];
  image: string;
  subcategories?: AmenitySubcategory[];
  phone?: string;
  timings?: string;
  location?: string;
};

export const amenities: Amenity[] = [
  {
    id: "play-area",
    number: "01",
    title: "Play Area",
    tag: "Recreation & Gaming",
    purpose: "Discover a recreational space featuring soft play activities for children and arcade gaming for an engaging entertainment experience.",
    activities: "Soft play exploration and arcade gaming.",
    targetAudience: "Children, families, and visitors seeking recreational entertainment.",
    subcategories: [
      {
        title: "Soft Play Area",
        description: "A dedicated play environment where children can explore, play, and enjoy an engaging recreational experience."
      },
      {
        title: "Arcade Games",
        description: "Enjoy arcade gaming as part of the recreational and entertainment experiences available at F3 Alley."
      }
    ],
    detailsToConfirm: [
      "Play equipment",
      "Age guidelines",
      "Safety arrangements",
      "Operating hours and access"
    ],
    image: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/2.jpg?tr=orig-true"
  },
  {
    id: "pool-table",
    number: "02",
    title: "Pool Table & Snooker",
    tag: "Indoor Cue Sports",
    purpose: "Enjoy a casual cue-sport experience with friends and make the most of your time at F3 Alley.",
    activities: "Pool and snooker cue sports.",
    targetAudience: "Friends, groups, and cue-sport enthusiasts.",
    detailsToConfirm: [
      "Number of tables",
      "Playing charges",
      "Operating hours"
    ],
    image: "/images/amenities/pool-table.jpg"
  },
  {
    id: "party-space",
    number: "03",
    title: "Open Space for Parties",
    tag: "Private Gatherings",
    purpose: "Bring friends and family together for celebrations and memorable social gatherings at F3 Alley.",
    activities: "Birthday parties, small celebrations, and private social events.",
    targetAudience: "Families, friends, and social groups.",
    detailsToConfirm: [
      "Maximum capacity",
      "Rental details & catering options",
      "Booking procedures"
    ],
    image: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Area4.png"
  },
  {
    id: "convention-hall",
    number: "04",
    title: "Convention Hall",
    tag: "Verdant Convention Hall",
    purpose: "A venue for bringing people together for events, functions, and special occasions.",
    activities: "Weddings, receptions, birthday parties, and corporate events.",
    targetAudience: "Families, event hosts, corporate groups, and wedding parties.",
    phone: "+91 99167 53756",
    timings: "Opens 11:00 AM",
    location: "Neeladri Nagar, Electronic City Phase I, Bengaluru",
    detailsToConfirm: [
      "Hall capacity and seating arrangements",
      "Event packages",
      "Rental prices and catering options"
    ],
    image: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Area2.jpg?tr=orig-true"
  },
  {
    id: "amphitheatre",
    number: "05",
    title: "Amphitheatre",
    tag: "Open-Air Culture",
    purpose: "An open-air gathering space for entertainment, performances, and community experiences.",
    activities: "Live performances, entertainment, and community experiences.",
    targetAudience: "Visitors, families, and community members.",
    detailsToConfirm: [
      "Seating capacity",
      "Sound & lighting setup",
      "Event schedules"
    ],
    image: "https://ik.imagekit.io/7nsyhy1fv/F3/Photos/edited/Amp%201.jpg"
  }
];

export const foodCourtInfo = {
  eyebrow: "MORE TO EXPLORE",
  headline: "F3 Alley Is Growing!",
  supportingHeadline: "More Flavours. More Choices. More Experiences.",
  description: "Discover a growing collection of food outlets at F3 Alley, with expansion planned to bring even more food experiences together under one destination.",
  currentCount: "14–15",
  plannedCount: "20",
  plannedHighlight: "20 OUTLETS PLANNED",
  supportingText: "Currently featuring approximately 14–15 outlets, with expansion planned to reach 20.",
  ctaText: "Explore the Food Court",
  ctaHref: "/brands",
  // Brands page banner specific content
  brandsEyebrow: "THE F3 ALLEY EXPERIENCE",
  brandsHeadline: "More Brands. More Flavours. More to Explore.",
  brandsDescription: "F3 Alley is growing! Discover a diverse collection of food outlets, with expansion planned to bring even more brands and food experiences together under one destination.",
  brandsCtaText: "Explore Our Brands",
  brandsCtaHref: "#brand-directory"
};

export const facilities = ["Play Area", "Pool Table & Snooker", "Open Space for Parties", "Convention Hall", "Amphitheatre", "Food Court (14–15 Outlets)"];

export const faqItems = [
  { question: "Where is F3 Alley?", answer: "F3 Alley is located at 1st cross road, Neeladri Road, Electronic city phase 1, Bengaluru, Karnataka, 560100. Nearest Metro: VM47+GF5. Nearest Bus Stop: Neeladri Nagar Bus Stop and Wipro Gate Bus Stop." },
  { question: "What can I eat at F3 Alley?", answer: "The directory includes momos, Chinese and Indo-Chinese food, wood-fired pizza, bao, waffles, café food, cookies, ice cream, North Indian street food, biryani, healthy bowls, traditional sweets, and more." },
  { question: "Are the brand listings confirmed?", answer: "Yes! The current directory features our officially confirmed brand line-up. Operating hours are generally 11 AM to 11 PM, 7 days a week." },
  { question: "Are events and offers live?", answer: "Check our events and offers pages for the latest updates on sports screenings, gaming, promotions, and new activities." },
];

export const venueAddress = "f3 alley, 1st cross road, Neeladri Road, Electronic city phase 1, Bengaluru, Karnataka, 560100";
export const venueAddressShort = "Neeladri Road · Electronic City Phase I · Bengaluru 560100";
export const venueHours = "11:00 AM – 11:00 PM (All 7 days a week)";
export const imageUrl = (url: string, width = 1400) => `${url}&w=${width}`;

export const generalVenueInfo = {
  phone: "+91 9113617904",
  whatsapp: "+91 9113617904",
  email: "f3alley369@gmail.com",
  instagram: "https://www.instagram.com/f3alley",
  instagramHandle: "@f3alley",
  googleMapsLink: "https://share.google/kUrvtUq5i1UqoQeXK",
  address: "f3 alley, 1st cross road, Neeladri Road, Electronic city phase 1, Bengaluru, Karnataka, 560100",
  landmark: "Gate no. 1 (Exit from Gate no. 2)",
  parking: "Balaji Bhavan Basement Parking",
  nearestMetro: "VM47+GF5, Service Rd, Konappana Agrahara, Electronic City",
  nearestBusStop: "Neeladri Nagar Bus Stop and Wipro Gate Bus Stop",
  distanceAirport: "83 Kms",
  distanceRailway: "Heelalige Railway Station 8 to 11 kms"
};
