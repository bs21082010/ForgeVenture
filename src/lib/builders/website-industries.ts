export interface IndustryTheme {
  id: string;
  name: string;
  keywords: string[];
  subIndustries: { name: string; keywords: string[] }[];
  accent: string;
  heroBg: string;
  cardBg: string;
  textMuted: string;
  getHeading: (title: string) => string;
  getSubheading: (title: string) => string;
  features: string[];
  pages: string[];
  heroGraphic: string;
}

const AI: IndustryTheme = {
  id: "ai", name: "AI & Machine Learning",
  keywords: ["ai", "artificial intelligence", "machine learning", "ml", "deep learning", "neural", "llm", "gpt", "chatbot", "computer vision", "nlp", "data science", "predictive", "automation", "intelligent"],
  subIndustries: [
    { name: "AI SaaS", keywords: ["ai platform", "ai tool", "ml platform", "model", "inference"] },
    { name: "Computer Vision", keywords: ["vision", "image recognition", "object detection", "facial", "ocr", "visual"] },
    { name: "NLP/Chatbots", keywords: ["chatbot", "nlp", "language", "text", "sentiment", "conversation"] },
    { name: "Data Science", keywords: ["data science", "analytics", "big data", "data mining", "statistics"] },
    { name: "Robotics", keywords: ["robot", "automation", "drone", "autonomous", "industrial ai"] },
  ],
  accent: "emerald", heroBg: "#051005", cardBg: "#0a2015", textMuted: "#88ddbb",
  getHeading: (t) => `${t} — Intelligence Amplified`,
  getSubheading: (t) => `Cutting-edge AI solutions. Transform your data into actionable intelligence.`,
  features: ["Neural Networks", "NLP Pipeline", "Computer Vision", "Predictive Analytics", "Model Deployment"],
  pages: ["Home", "Models", "Solutions", "Research", "API", "Contact"],
  heroGraphic: "🤖",
};

const Technology: IndustryTheme = {
  id: "tech", name: "Technology",
  keywords: ["tech", "technology", "software", "saas", "platform", "app", "cloud", "digital", "startup", "dev", "developer", "programming", "code", "web", "mobile", "enterprise"],
  subIndustries: [
    { name: "SaaS", keywords: ["saas", "subscription", "cloud software", "b2b saas", "b2c saas"] },
    { name: "Cybersecurity", keywords: ["cyber", "security", "encryption", "firewall", "antivirus", "pentest", "zero trust"] },
    { name: "Cloud Computing", keywords: ["cloud", "aws", "azure", "gcp", "devops", "infrastructure", "kubernetes"] },
    { name: "Blockchain", keywords: ["blockchain", "web3", "crypto", "nft", "defi", "smart contract", "bitcoin"] },
    { name: "IoT", keywords: ["iot", "internet of things", "smart home", "connected", "sensor", "embedded"] },
    { name: "Mobile Apps", keywords: ["mobile app", "ios", "android", "flutter", "react native", "app development"] },
    { name: "Web Development", keywords: ["web dev", "web development", "frontend", "backend", "full stack", "website"] },
  ],
  accent: "indigo", heroBg: "#0a0a1a", cardBg: "#1a1a3e", textMuted: "#94a3d8",
  getHeading: (t) => `${t} — Built for Scale`,
  getSubheading: (t) => `Enterprise-grade technology solutions. Automate workflows, boost productivity, and grow exponentially.`,
  features: ["Cloud-Native", "Team Collaboration", "Advanced Analytics", "API-First", "Enterprise Security"],
  pages: ["Home", "Features", "Solutions", "Pricing", "Docs", "Contact"],
  heroGraphic: "💻",
};

const Gaming: IndustryTheme = {
  id: "gaming", name: "Gaming & Esports",
  keywords: ["game", "gaming", "esports", "stream", "twitch", "youtube gaming", "play", "gamer", "video game", "rpg", "fps", "multiplayer", "mobile game", "indie game"],
  subIndustries: [
    { name: "Game Development", keywords: ["game dev", "game studio", "indie game", "game design", "unity", "unreal"] },
    { name: "Esports", keywords: ["esports", "competitive", "tournament", "pro gaming", "league", "ladder"] },
    { name: "Game Streaming", keywords: ["stream", "live stream", "twitch", "content creator", "lets play"] },
    { name: "Mobile Gaming", keywords: ["mobile game", "android game", "ios game", "hypercasual", "arcade"] },
    { name: "Gaming Community", keywords: ["gaming community", "clan", "guild", "server", "discord", "mod"] },
  ],
  accent: "cyan", heroBg: "#050510", cardBg: "#0f0f2a", textMuted: "#88ccdd",
  getHeading: (t) => `${t} — Level Up`,
  getSubheading: (t) => `Next-gen gaming platform. Compete, stream, and connect with millions of players worldwide.`,
  features: ["Live Streaming", "Tournaments", "Community Hub", "Game Analytics", "Cross-Platform"],
  pages: ["Home", "Games", "Tournaments", "Community", "Leaderboard"],
  heroGraphic: "🎮",
};

const Food: IndustryTheme = {
  id: "food", name: "Food & Beverage",
  keywords: ["food", "restaurant", "cafe", "bakery", "coffee", "pizza", "burger", "sushi", "italian", "mexican", "chinese", "indian", "thai", "vegan", "organic", "brewery", "catering", "meal", "culinary", "chef"],
  subIndustries: [
    { name: "Fine Dining", keywords: ["fine dining", "gourmet", "upscale", "luxury restaurant", "michelin"] },
    { name: "Casual Dining", keywords: ["casual", "family restaurant", "diner", "bistro", "pub", "bar food"] },
    { name: "Fast Food", keywords: ["fast food", "quick service", "takeout", "drive thru", "fast casual"] },
    { name: "Cafe & Bakery", keywords: ["cafe", "coffee shop", "bakery", "pastry", "donut", "bagel", "patisserie"] },
    { name: "Brewery & Bar", keywords: ["brewery", "craft beer", "winery", "distillery", "bar", "pub", "taproom"] },
    { name: "Catering", keywords: ["catering", "event catering", "corporate catering", "wedding catering"] },
    { name: "Food Delivery", keywords: ["delivery", "takeout", "food delivery", "meal prep", "meal kit"] },
    { name: "Specialty Food", keywords: ["vegan", "vegetarian", "gluten free", "organic", "farm to table", "sushi"] },
  ],
  accent: "orange", heroBg: "#1a0f0a", cardBg: "#2a1a10", textMuted: "#c4a882",
  getHeading: (t) => `Welcome to ${t}`,
  getSubheading: (t) => `Authentic flavors crafted with passion. Fresh ingredients, timeless recipes, unforgettable experience.`,
  features: ["Farm-Fresh Ingredients", "Award-Winning Chef", "Warm Ambiance", "Seasonal Menu", "Private Events"],
  pages: ["Home", "Menu", "Reservations", "Gallery", "Contact"],
  heroGraphic: "🍽️",
};

const Ecommerce: IndustryTheme = {
  id: "ecommerce", name: "E-Commerce & Retail",
  keywords: ["ecommerce", "e-commerce", "shop", "store", "retail", "online store", "marketplace", "shopping", "product", "brand", "fashion", "clothing", "accessories", "jewelry", "electronics", "home goods", "beauty", "cosmetics"],
  subIndustries: [
    { name: "Fashion", keywords: ["fashion", "clothing", "apparel", "streetwear", "designer", "boutique", "vintage"] },
    { name: "Electronics", keywords: ["electronics", "gadgets", "tech store", "computer", "phone", "accessories"] },
    { name: "Home & Living", keywords: ["home decor", "furniture", "home goods", "interior", "kitchen", "bedding"] },
    { name: "Beauty & Cosmetics", keywords: ["beauty", "cosmetics", "skincare", "makeup", "hair care", "perfume"] },
    { name: "Jewelry & Accessories", keywords: ["jewelry", "watches", "accessories", "handbags", "sunglasses"] },
    { name: "Pet Supplies", keywords: ["pet store", "pet supplies", "dog", "cat", "pet food", "pet toys"] },
    { name: "Books & Media", keywords: ["bookstore", "books", "ebooks", "magazine", "comics", "manga"] },
    { name: "Sports & Outdoors", keywords: ["sports store", "outdoor gear", "camping", "fitness equipment"] },
  ],
  accent: "purple", heroBg: "#120a1a", cardBg: "#22103a", textMuted: "#b8a0d8",
  getHeading: (t) => `${t} — Shop the Best`,
  getSubheading: (t) => `Curated collections, unbeatable prices, delivered to your door. Discover what's new and trending today.`,
  features: ["Free Shipping", "Easy Returns", "24/7 Support", "Best Prices", "Loyalty Program"],
  pages: ["Home", "Shop", "Categories", "Deals", "Cart", "Contact"],
  heroGraphic: "🛍️",
};

const Healthcare: IndustryTheme = {
  id: "healthcare", name: "Healthcare & Medical",
  keywords: ["health", "healthcare", "medical", "hospital", "clinic", "doctor", "dentist", "pharmacy", "medicine", "wellness", "fitness", "therapy", "mental health", "telemedicine", "health tech", "biotech", "pharmaceutical"],
  subIndustries: [
    { name: "Hospital & Clinic", keywords: ["hospital", "clinic", "medical center", "urgent care", "healthcare provider"] },
    { name: "Dental", keywords: ["dentist", "dental", "orthodontist", "teeth", "smile", "oral health"] },
    { name: "Mental Health", keywords: ["mental health", "therapy", "counseling", "psychologist", "psychiatrist"] },
    { name: "Fitness & Gym", keywords: ["gym", "fitness", "workout", "personal trainer", "crossfit", "yoga"] },
    { name: "Telemedicine", keywords: ["telemedicine", "telehealth", "virtual care", "online doctor"] },
    { name: "Pharmacy", keywords: ["pharmacy", "drugstore", "prescription", "medication", "wellness store"] },
    { name: "Biotech", keywords: ["biotech", "biotechnology", "research", "lab", "clinical trial"] },
    { name: "Senior Care", keywords: ["senior care", "elderly", "nursing home", "assisted living", "home care"] },
  ],
  accent: "teal", heroBg: "#0a1a12", cardBg: "#0a2a1a", textMuted: "#88ddbb",
  getHeading: (t) => `${t} — Your Health First`,
  getSubheading: (t) => `Personalized healthcare solutions. Expert professionals, modern facilities, compassionate care for all.`,
  features: ["24/7 Telemedicine", "Expert Doctors", "Modern Facilities", "Personalized Care", "Health Plans"],
  pages: ["Home", "Services", "Doctors", "Patient Portal", "Contact"],
  heroGraphic: "🏥",
};

const Finance: IndustryTheme = {
  id: "finance", name: "Finance & Banking",
  keywords: ["finance", "bank", "banking", "financial", "investment", "insurance", "stock", "trading", "crypto", "fintech", "accounting", "tax", "wealth", "mortgage", "loan", "credit", "payments"],
  subIndustries: [
    { name: "Banking", keywords: ["bank", "banking", "savings", "checking", "credit union", "digital bank"] },
    { name: "Investment", keywords: ["investment", "wealth management", "stock", "trading", "portfolio", "broker"] },
    { name: "Insurance", keywords: ["insurance", "life insurance", "health insurance", "car insurance", "home insurance"] },
    { name: "Fintech", keywords: ["fintech", "payments", "mobile payment", "digital wallet", "payment gateway"] },
    { name: "Accounting", keywords: ["accounting", "bookkeeping", "tax", "payroll", "cpa", "audit"] },
    { name: "Real Estate Finance", keywords: ["mortgage", "real estate finance", "property loan", "refinance"] },
    { name: "Cryptocurrency", keywords: ["crypto", "bitcoin", "ethereum", "exchange", "defi", "wallet"] },
    { name: "Lending", keywords: ["loan", "lending", "credit", "microfinance", "personal loan"] },
  ],
  accent: "blue", heroBg: "#0a0a1a", cardBg: "#0f1a2e", textMuted: "#94b8d8",
  getHeading: (t) => `${t} — Smart Money Moves`,
  getSubheading: (t) => `Secure, innovative financial solutions. Manage your wealth, investments, and future with confidence.`,
  features: ["Secure Platform", "Real-Time Analytics", "Multi-Currency", "Automated Reports", "Expert Support"],
  pages: ["Home", "Services", "Solutions", "Pricing", "About", "Contact"],
  heroGraphic: "💰",
};

const Education: IndustryTheme = {
  id: "education", name: "Education & Learning",
  keywords: ["education", "school", "university", "college", "learning", "course", "training", "tutor", "academy", "online course", "e-learning", "elearning", "virtual classroom", "edtech", "student", "teacher", "campus"],
  subIndustries: [
    { name: "Online Learning", keywords: ["online course", "e-learning", "elearning", "mooc", "virtual learning"] },
    { name: "K-12 School", keywords: ["school", "elementary", "high school", "k-12", "primary", "secondary"] },
    { name: "Higher Education", keywords: ["university", "college", "campus", "graduate", "undergraduate"] },
    { name: "Coding Bootcamp", keywords: ["coding bootcamp", "programming course", "software engineering", "web dev"] },
    { name: "Language Learning", keywords: ["language", "english", "spanish", "french", "esl", "translation"] },
    { name: "Music & Arts", keywords: ["music school", "art class", "dance", "piano", "guitar", "violin"] },
    { name: "Test Prep", keywords: ["test prep", "sat", "act", "gre", "gmat", "exam", "certification"] },
    { name: "Corporate Training", keywords: ["corporate training", "professional development", "upskill"] },
  ],
  accent: "yellow", heroBg: "#0a0a05", cardBg: "#1a1a0a", textMuted: "#c4b880",
  getHeading: (t) => `${t} — Learn Without Limits`,
  getSubheading: (t) => `Empowering learners worldwide with quality education. Expert instructors, flexible schedules, proven results.`,
  features: ["Expert Instructors", "Flexible Schedule", "Certification", "Interactive Learning", "Community"],
  pages: ["Home", "Courses", "Programs", "Resources", "Contact"],
  heroGraphic: "📚",
};

const Travel: IndustryTheme = {
  id: "travel", name: "Travel & Hospitality",
  keywords: ["travel", "tourism", "hotel", "resort", "vacation", "tour", "flight", "booking", "destination", "adventure", "cruise", "hospitality", "inn", "lodge", "hostel", "getaway"],
  subIndustries: [
    { name: "Hotels & Resorts", keywords: ["hotel", "resort", "inn", "lodge", "accommodation", "luxury hotel"] },
    { name: "Travel Agency", keywords: ["travel agency", "tour operator", "vacation package", "travel planner"] },
    { name: "Adventure Travel", keywords: ["adventure", "trekking", "hiking", "safari", "expedition", "outdoor"] },
    { name: "Luxury Travel", keywords: ["luxury travel", "vip", "concierge", "private jet", "yacht"] },
    { name: "Eco Tourism", keywords: ["eco tourism", "sustainable", "ecolodge", "green travel", "nature"] },
    { name: "Business Travel", keywords: ["business travel", "corporate travel", "travel management"] },
    { name: "Food Tourism", keywords: ["food tour", "culinary travel", "wine tour", "cooking vacation"] },
  ],
  accent: "orange", heroBg: "#0a0a12", cardBg: "#1a1520", textMuted: "#c4a8a0",
  getHeading: (t) => `${t} — Explore the World`,
  getSubheading: (t) => `Curated travel experiences. Discover breathtaking destinations, book unique stays, create memories.`,
  features: ["Best Rates", "24/7 Support", "Curated Experiences", "Travel Insurance", "Rewards Program"],
  pages: ["Home", "Destinations", "Tours", "Blog", "Contact"],
  heroGraphic: "✈️",
};

const RealEstate: IndustryTheme = {
  id: "realestate", name: "Real Estate",
  keywords: ["real estate", "property", "house", "home", "apartment", "condo", "rental", "landlord", "tenant", "buy", "sell", "rent", "mortgage", "realtor", "agent", "broker", "commercial", "residential"],
  subIndustries: [
    { name: "Residential Real Estate", keywords: ["residential", "home buyer", "house for sale", "family home", "condo"] },
    { name: "Commercial Real Estate", keywords: ["commercial", "office space", "retail space", "industrial property"] },
    { name: "Property Management", keywords: ["property management", "landlord", "tenant", "rental management"] },
    { name: "Real Estate Agency", keywords: ["realtor", "real estate agent", "broker", "realty"] },
    { name: "Luxury Properties", keywords: ["luxury", "mansion", "estate", "waterfront", "penthouse"] },
    { name: "Real Estate Investment", keywords: ["real estate investment", "rei", "property investment", "flipping"] },
  ],
  accent: "rose", heroBg: "#0f0a0a", cardBg: "#1a1015", textMuted: "#c4a0a8",
  getHeading: (t) => `${t} — Find Your Dream Home`,
  getSubheading: (t) => `Premium properties in prime locations. Expert guidance through every step of your real estate journey.`,
  features: ["Virtual Tours", "Market Analysis", "Expert Agents", "Financing Options", "Property Alerts"],
  pages: ["Home", "Listings", "Buyers", "Sellers", "About", "Contact"],
  heroGraphic: "🏠",
};

const Creative: IndustryTheme = {
  id: "creative", name: "Creative & Design",
  keywords: ["creative", "design", "photography", "videography", "graphic design", "ui ux", "branding", "illustration", "animation", "studio", "creative agency", "artist", "art", "painting", "sculpture", "digital art"],
  subIndustries: [
    { name: "Photography", keywords: ["photography", "photographer", "wedding photography", "portrait", "event photo"] },
    { name: "Videography", keywords: ["videography", "video production", "film", "cinematography", "video editing"] },
    { name: "Graphic Design", keywords: ["graphic design", "logo", "branding", "illustration", "print design"] },
    { name: "UI/UX Design", keywords: ["ui design", "ux design", "product design", "web design", "app design"] },
    { name: "Animation", keywords: ["animation", "motion graphics", "3d art", "vfx", "visual effects"] },
    { name: "Art Gallery", keywords: ["art gallery", "fine art", "exhibition", "museum", "contemporary art"] },
  ],
  accent: "rose", heroBg: "#0a0a0f", cardBg: "#1a0a1a", textMuted: "#cc88bb",
  getHeading: (t) => `${t} — Bring Ideas to Life`,
  getSubheading: (t) => `Award-winning creative services. We craft stunning visuals, compelling stories, and memorable brands.`,
  features: ["Creative Direction", "Brand Strategy", "Visual Design", "Motion Graphics", "Digital Marketing"],
  pages: ["Home", "Portfolio", "Services", "Process", "Contact"],
  heroGraphic: "🎨",
};

const Automotive: IndustryTheme = {
  id: "automotive", name: "Automotive",
  keywords: ["auto", "automotive", "car", "vehicle", "dealer", "dealership", "mechanic", "repair", "garage", "tire", "auto parts", "car wash", "detailing", "electric vehicle", "ev", "motorcycle", "truck"],
  subIndustries: [
    { name: "Car Dealership", keywords: ["car dealer", "dealership", "new car", "used car", "auto sales"] },
    { name: "Auto Repair", keywords: ["auto repair", "mechanic", "garage", "car service", "tune up", "oil change"] },
    { name: "Car Wash & Detailing", keywords: ["car wash", "detailing", "auto detailing", "car cleaning"] },
    { name: "Auto Parts", keywords: ["auto parts", "car parts", "tire", "wheel", "accessories", "performance"] },
    { name: "Electric Vehicles", keywords: ["ev", "electric vehicle", "tesla", "charging", "e-bike"] },
    { name: "Motorcycle", keywords: ["motorcycle", "bike shop", "motorsport", "dirt bike", "harley"] },
  ],
  accent: "cyan", heroBg: "#050a0a", cardBg: "#0a1515", textMuted: "#88bbcc",
  getHeading: (t) => `${t} — Drive the Future`,
  getSubheading: (t) => `Premium automotive services. From sales to service, we keep you moving with excellence and reliability.`,
  features: ["Certified Technicians", "Genuine Parts", "Nationwide Warranty", "Financing Available", "Pickup & Delivery"],
  pages: ["Home", "Inventory", "Services", "Financing", "Contact"],
  heroGraphic: "🚗",
};

const Construction: IndustryTheme = {
  id: "construction", name: "Construction & Home Services",
  keywords: ["construction", "contractor", "builder", "remodeling", "renovation", "home improvement", "plumbing", "electrical", "hvac", "roofing", "landscaping", "painting", "flooring", "carpentry", "general contractor", "architecture"],
  subIndustries: [
    { name: "General Contractor", keywords: ["general contractor", "construction company", "builder", "development"] },
    { name: "Home Renovation", keywords: ["remodeling", "renovation", "home improvement", "kitchen", "bathroom"] },
    { name: "Plumbing", keywords: ["plumber", "plumbing", "drain", "water heater", "pipe"] },
    { name: "Electrical", keywords: ["electrician", "electrical", "wiring", "lighting", "panel"] },
    { name: "HVAC", keywords: ["hvac", "heating", "ac", "air conditioning", "furnace", "thermostat"] },
    { name: "Roofing", keywords: ["roofing", "roof", "shingle", "gutter", "roof repair"] },
    { name: "Landscaping", keywords: ["landscaping", "lawn", "garden", "yard", "tree service", "snow removal"] },
    { name: "Painting", keywords: ["painting", "painter", "interior painting", "exterior painting"] },
    { name: "Flooring", keywords: ["flooring", "hardwood", "tile", "carpet", "laminate"] },
    { name: "Architecture", keywords: ["architect", "architecture", "design build", "blueprint", "structural"] },
  ],
  accent: "blue", heroBg: "#0a0a0f", cardBg: "#0f1520", textMuted: "#8899bb",
  getHeading: (t) => `${t} — Building Excellence`,
  getSubheading: (t) => `Quality craftsmanship, reliable service. Transforming visions into reality with precision and care.`,
  features: ["Licensed & Insured", "Free Estimates", "Warranty", "Eco-Friendly", "On-Time Delivery"],
  pages: ["Home", "Services", "Projects", "Gallery", "Contact"],
  heroGraphic: "🏗️",
};

const Beauty: IndustryTheme = {
  id: "beauty", name: "Beauty & Wellness",
  keywords: ["beauty", "salon", "spa", "hair", "nail", "barber", "massage", "skincare", "makeup", "cosmetics", "lash", "brow", "waxing", "tanning", "wellness", "yoga", "meditation", "holistic"],
  subIndustries: [
    { name: "Hair Salon", keywords: ["hair salon", "hairstylist", "haircut", "color", "highlights", "barber"] },
    { name: "Nail Salon", keywords: ["nail salon", "manicure", "pedicure", "acrylic", "gel", "nail art"] },
    { name: "Day Spa", keywords: ["spa", "massage", "facial", "body treatment", "sauna", "hot tub"] },
    { name: "Barbershop", keywords: ["barber", "barbershop", "mens hair", "beard", "straight razor"] },
    { name: "Skincare Clinic", keywords: ["skincare", "facial", "esthetician", "acne", "anti-aging"] },
    { name: "Yoga & Meditation", keywords: ["yoga", "meditation", "pilates", "mindfulness", "wellness studio"] },
    { name: "Makeup Studio", keywords: ["makeup", "cosmetics", "beauty artist", "bridal makeup"] },
    { name: "Permanent Makeup", keywords: ["permanent makeup", "microblading", "lip blush", "eyeliner"] },
  ],
  accent: "pink", heroBg: "#0f0a0a", cardBg: "#1a0f15", textMuted: "#cc88aa",
  getHeading: (t) => `${t} — Beauty Redefined`,
  getSubheading: (t) => `Premium beauty and wellness services. Look your best, feel your best, every day.`,
  features: ["Top Stylists", "Premium Products", "Relaxing Atmosphere", "Customized Treatments", "Gift Cards"],
  pages: ["Home", "Services", "Gallery", "Book Now", "Contact"],
  heroGraphic: "💇",
};

const Legal: IndustryTheme = {
  id: "legal", name: "Legal Services",
  keywords: ["law", "legal", "lawyer", "attorney", "law firm", "legal services", "court", "litigation", "corporate law", "criminal", "divorce", "estate", "immigration", "bankruptcy", "personal injury", "ip", "trademark", "patent"],
  subIndustries: [
    { name: "Corporate Law", keywords: ["corporate law", "business law", "contract", "merger", "compliance"] },
    { name: "Criminal Defense", keywords: ["criminal", "defense", "dui", "felony", "misdemeanor"] },
    { name: "Family Law", keywords: ["family law", "divorce", "custody", "child support", "adoption"] },
    { name: "Personal Injury", keywords: ["personal injury", "accident", "car accident", "slip and fall"] },
    { name: "Immigration", keywords: ["immigration", "visa", "green card", "citizenship", "asylum"] },
    { name: "Estate Planning", keywords: ["estate", "will", "trust", "probate", "elder law"] },
    { name: "Intellectual Property", keywords: ["ip", "trademark", "patent", "copyright", "intellectual property"] },
    { name: "Real Estate Law", keywords: ["real estate law", "property law", "title", "closing"] },
  ],
  accent: "blue", heroBg: "#05080f", cardBg: "#0a1020", textMuted: "#8899cc",
  getHeading: (t) => `${t} — Justice Matters`,
  getSubheading: (t) => `Experienced legal representation. Protecting your rights and interests with dedication and expertise.`,
  features: ["Free Consultation", "Experienced Team", "Proven Results", "Personalized Approach", "24/7 Availability"],
  pages: ["Home", "Practice Areas", "Our Team", "Resources", "Contact"],
  heroGraphic: "⚖️",
};

const Entertainment: IndustryTheme = {
  id: "entertainment", name: "Entertainment & Events",
  keywords: ["entertainment", "events", "event planning", "wedding", "concert", "music", "venue", "nightclub", "theater", "cinema", "arcade", "escape room", "party", "festival", "comedy", "live music", "dj", "performance"],
  subIndustries: [
    { name: "Event Planning", keywords: ["event planner", "event planning", "coordinator", "corporate event"] },
    { name: "Wedding Planning", keywords: ["wedding", "wedding planner", "bridal", "ceremony", "reception"] },
    { name: "Music Venue", keywords: ["music venue", "concert hall", "live music", "band", "nightclub"] },
    { name: "Theater & Cinema", keywords: ["theater", "cinema", "movie", "play", "stage", "performance"] },
    { name: "Escape Room", keywords: ["escape room", "puzzle room", "adventure game", "team building"] },
    { name: "Arcade & Gaming", keywords: ["arcade", "game center", "virtual reality", "vr arcade", "billiards"] },
    { name: "Festival", keywords: ["festival", "music festival", "food festival", "art fair", "carnival"] },
  ],
  accent: "rose", heroBg: "#0a050a", cardBg: "#150a15", textMuted: "#cc88cc",
  getHeading: (t) => `${t} — Unforgettable Moments`,
  getSubheading: (t) => `Creating extraordinary experiences. From intimate gatherings to grand celebrations, we make it memorable.`,
  features: ["Premium Venues", "Expert Planning", "Entertainment", "Catering", "Photography"],
  pages: ["Home", "Events", "Venues", "Gallery", "Contact"],
  heroGraphic: "🎭",
};

const Sports: IndustryTheme = {
  id: "sports", name: "Sports & Recreation",
  keywords: ["sports", "fitness", "gym", "training", "coach", "athlete", "soccer", "basketball", "football", "tennis", "golf", "swimming", "martial arts", "boxing", "yoga", "pilates", "cycling", "running", "outdoor", "recreation"],
  subIndustries: [
    { name: "Gym & Fitness", keywords: ["gym", "fitness center", "workout", "crossfit", "weight training"] },
    { name: "Sports Club", keywords: ["sports club", "soccer club", "basketball", "tennis", "golf club"] },
    { name: "Martial Arts", keywords: ["martial arts", "karate", "taekwondo", "judo", "bjj", "muay thai"] },
    { name: "Personal Training", keywords: ["personal trainer", "coach", "fitness coach", "nutrition coach"] },
    { name: "Yoga Studio", keywords: ["yoga", "pilates", "meditation", "wellness studio", "barre"] },
    { name: "Dance Studio", keywords: ["dance", "ballet", "hip hop", "salsa", "ballroom", "zumba"] },
    { name: "Outdoor Recreation", keywords: ["outdoor", "hiking", "camping", "fishing", "hunting", "climbing"] },
    { name: "Swimming", keywords: ["swimming", "pool", "aquatics", "diving", "water sports"] },
  ],
  accent: "emerald", heroBg: "#050a0a", cardBg: "#0a1510", textMuted: "#88ccaa",
  getHeading: (t) => `${t} — Unleash Potential`,
  getSubheading: (t) => `World-class facilities, expert coaching. Achieve your fitness goals and compete at your best.`,
  features: ["Expert Coaches", "State-of-Art Facilities", "Flexible Plans", "Competition Prep", "Nutrition Guidance"],
  pages: ["Home", "Programs", "Schedule", "Membership", "Contact"],
  heroGraphic: "🏆",
};

const Agriculture: IndustryTheme = {
  id: "agriculture", name: "Agriculture & Environment",
  keywords: ["agriculture", "farm", "farming", "organic", "sustainable", "agri", "crop", "livestock", "ranch", "vineyard", "winery", "garden", "nursery", "greenhouse", "agritech", "environment", "conservation", "solar", "renewable", "green energy"],
  subIndustries: [
    { name: "Farming", keywords: ["farm", "farming", "crop", "harvest", "organic farm", "ranch"] },
    { name: "Vineyard & Winery", keywords: ["vineyard", "winery", "wine", "grape", "vintner"] },
    { name: "AgriTech", keywords: ["agritech", "agri tech", "precision farming", "smart farming"] },
    { name: "Environmental", keywords: ["environment", "conservation", "sustainability", "green", "eco"] },
    { name: "Renewable Energy", keywords: ["solar", "renewable", "green energy", "wind", "solar panel"] },
    { name: "Garden & Nursery", keywords: ["nursery", "garden center", "plant", "flower", "landscape supply"] },
  ],
  accent: "green", heroBg: "#050a05", cardBg: "#0a150a", textMuted: "#88cc88",
  getHeading: (t) => `${t} — Growing Together`,
  getSubheading: (t) => `Sustainable solutions for a better future. Nurturing nature, feeding communities, preserving our planet.`,
  features: ["Sustainable Practices", "Farm-to-Table", "Organic Certified", "Community Supported", "Eco-Friendly"],
  pages: ["Home", "Products", "Sustainability", "Blog", "Contact"],
  heroGraphic: "🌱",
};

const Logistics: IndustryTheme = {
  id: "logistics", name: "Logistics & Supply Chain",
  keywords: ["logistics", "supply chain", "shipping", "delivery", "warehouse", "freight", "cargo", "transportation", "courier", "trucking", "fleet", "inventory", "distribution", "3pl", "fulfillment", "last mile"],
  subIndustries: [
    { name: "Freight & Trucking", keywords: ["freight", "trucking", "semi", "truckload", "ltl", "flatbed"] },
    { name: "Courier & Parcel", keywords: ["courier", "parcel", "last mile", "express delivery", "same day"] },
    { name: "Warehousing", keywords: ["warehouse", "storage", "fulfillment", "distribution center"] },
    { name: "Supply Chain Tech", keywords: ["supply chain", "scm", "inventory management", "logistics tech"] },
    { name: "Cold Chain", keywords: ["cold chain", "refrigerated", "frozen", "temperature controlled"] },
    { name: "International Shipping", keywords: ["international", "customs", "import", "export", "global trade"] },
  ],
  accent: "orange", heroBg: "#0a0805", cardBg: "#151008", textMuted: "#ccaa88",
  getHeading: (t) => `${t} — Move Faster`,
  getSubheading: (t) => `End-to-end logistics solutions. Reliable, efficient, and scalable supply chain management for your business.`,
  features: ["Real-Time Tracking", "Global Coverage", "Smart Routing", "Inventory Control", "24/7 Support"],
  pages: ["Home", "Services", "Tracking", "Resources", "Contact"],
  heroGraphic: "🚚",
};

const Marketing: IndustryTheme = {
  id: "marketing", name: "Marketing & Advertising",
  keywords: ["marketing", "advertising", "digital marketing", "seo", "social media", "content", "brand", "pr", "public relations", "media", "agency", "campaign", "growth", "marketing agency", "digital agency"],
  subIndustries: [
    { name: "Digital Marketing", keywords: ["digital marketing", "online marketing", "ppc", "sem", "adwords"] },
    { name: "SEO Agency", keywords: ["seo", "search engine", "organic", "link building", "keyword"] },
    { name: "Social Media", keywords: ["social media", "instagram", "facebook", "tiktok", "influencer"] },
    { name: "Content Marketing", keywords: ["content", "copywriting", "blog", "article", "content strategy"] },
    { name: "PR Agency", keywords: ["pr", "public relations", "media relations", "press"] },
    { name: "Branding Agency", keywords: ["branding", "brand strategy", "rebrand", "brand identity"] },
    { name: "Growth Marketing", keywords: ["growth", "growth hacking", "cro", "conversion", "acquisition"] },
  ],
  accent: "indigo", heroBg: "#0a050f", cardBg: "#0f0a1a", textMuted: "#aa88cc",
  getHeading: (t) => `${t} — Amplify Your Brand`,
  getSubheading: (t) => `Data-driven marketing strategies. Reach your audience, grow your brand, and drive measurable results.`,
  features: ["Data-Driven Strategy", "Creative Campaigns", "Multi-Channel", "Analytics & Reporting", "ROI Focused"],
  pages: ["Home", "Services", "Case Studies", "Blog", "Contact"],
  heroGraphic: "📈",
};

const NonProfit: IndustryTheme = {
  id: "nonprofit", name: "Non-Profit & Community",
  keywords: ["nonprofit", "non-profit", "ngo", "charity", "foundation", "community", "volunteer", "donation", "fundraising", "cause", "social impact", "humanitarian", "relief", "advocacy", "church", "faith", "religious", "ministry"],
  subIndustries: [
    { name: "Charity", keywords: ["charity", "donation", "fundraising", "giving", "philanthropy"] },
    { name: "Humanitarian Aid", keywords: ["humanitarian", "relief", "disaster", "refugee", "food bank"] },
    { name: "Environmental NGO", keywords: ["environmental", "conservation", "wildlife", "climate", "ocean"] },
    { name: "Educational Nonprofit", keywords: ["educational nonprofit", "literacy", "scholarship", "youth"] },
    { name: "Health NGO", keywords: ["health ngo", "medical charity", "global health", "disease"] },
    { name: "Religious Organization", keywords: ["church", "faith", "ministry", "worship", "religious"] },
    { name: "Animal Welfare", keywords: ["animal", "pet rescue", "shelter", "adoption", "wildlife rescue"] },
  ],
  accent: "emerald", heroBg: "#050a05", cardBg: "#0a150a", textMuted: "#88ccaa",
  getHeading: (t) => `${t} — Making a Difference`,
  getSubheading: (t) => `Together we can create positive change. Join our mission to build a better world for everyone.`,
  features: ["Make a Donation", "Volunteer", "Our Impact", "Transparency", "Community"],
  pages: ["Home", "Our Work", "Get Involved", "About", "Donate"],
  heroGraphic: "💝",
};

export const INDUSTRIES: IndustryTheme[] = [
  Technology, AI, Gaming, Food, Ecommerce, Healthcare, Finance, Education,
  Travel, RealEstate, Creative, Automotive, Construction, Beauty, Legal,
  Entertainment, Sports, Agriculture, Logistics, Marketing, NonProfit,
];

export function findIndustry(prompt: string): IndustryTheme {
  const p = prompt.toLowerCase();

  const idKeywords: Record<string, number> = {
    healthcare: 10, medical: 10, hospital: 10, clinic: 10, doctor: 8, patient: 6,
    fintech: 10, finance: 8, bank: 8, banking: 8, insurance: 8, invest: 6,
    restaurant: 10, food: 8, bakery: 8, catering: 8, café: 8, cafe: 8, pizza: 8,
    game: 8, gaming: 8, esports: 10, twitch: 8,
    school: 10, university: 10, college: 10, education: 8, course: 6, learn: 6,
    ecommerce: 10, "e-commerce": 10, shopify: 8, woocommerce: 8,
    travel: 8, hotel: 8, tourism: 8, airline: 8,
    real: 0, estate: 3, property: 6, mortgage: 8,
    legal: 8, lawyer: 10, attorney: 10, law: 8, firm: 3,
    automotive: 8, car: 6, auto: 6, mechanic: 8, dealership: 8,
    beauty: 8, salon: 10, spa: 8, cosmetic: 8,
    non: 0, profit: 5, "non-profit": 10, nonprofit: 10, charity: 10, donation: 8,
    logistics: 8, warehouse: 6, supply: 4, chain: 2, freight: 8,
    construction: 8, builder: 6, contractor: 8, renovation: 6,
    artist: 8, portfolio: 6, photography: 8, creative: 4, design: 4,
    entertainment: 8, music: 6, film: 6, streaming: 6,
    agriculture: 8, farming: 8, organic: 6, farm: 6,
    marketing: 6, advertising: 6, seo: 6, "social media": 6,
    sport: 8, fitness: 8, gym: 8, athlete: 8, training: 4,
    transportation: 8, logistic: 8, delivery: 6, fleet: 6,
  };

  let bestMatch: IndustryTheme = Technology;
  let bestScore = -1;

  for (const industry of INDUSTRIES) {
    let score = 0;
    for (const kw of industry.keywords) {
      if (p.includes(kw.toLowerCase())) {
        const bonus = idKeywords[kw] || 2;
        score += bonus;
      }
    }
    for (const sub of industry.subIndustries) {
      for (const kw of sub.keywords) {
        if (p.includes(kw.toLowerCase())) {
          const bonus = idKeywords[kw] || 3;
          score += bonus;
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = industry;
    }
  }

  return bestMatch;
}
