// Tabliya — menu data
// Real Egyptian dishes, real photos: Pexels, Pixabay and Wikimedia Commons (free licences).
// Each dish carries its photo credit; the credits page renders the full list from this file.

export type DishCategory = "mezze" | "mains" | "grills" | "desserts" | "drinks";

export interface DishCredit {
  author: string;
  licence: string;
  licenceUrl: string;
  source: string; // photo page
}

export interface Dish {
  id: string;
  nameAr: string;
  nameEn: string;
  category: DishCategory;
  description: string;   // Arabic, one line
  descriptionEn: string; // English, one line
  price: number;         // EGP
  image: string;
  credit: DishCredit;
}

export const categories: { id: DishCategory; labelAr: string; labelEn: string }[] = [
  { id: "mezze", labelAr: "مقبلات", labelEn: "Mezze" },
  { id: "mains", labelAr: "أطباق رئيسية", labelEn: "Mains" },
  { id: "grills", labelAr: "مشويات", labelEn: "Grills" },
  { id: "desserts", labelAr: "حلويات", labelEn: "Desserts" },
  { id: "drinks", labelAr: "مشروبات", labelEn: "Drinks" },
];

export const dishes: Dish[] = [

  {
    id: "koshari",
    nameAr: "كشري",
    nameEn: "Koshari",
    category: "mains",
    description: "أرز وعدس ومكرونة بصلصة طماطم بالكمون، متغطي بالبصل المقلي المقرمش.",
    descriptionEn: "Rice, lentils and pasta under spiced tomato sauce and crispy fried onions.",
    price: 110,
    image: "/plates/koshary2.jpg",
    credit: {
      author: "MADEINEGYPT.CA",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/10445962/",
    },
  },
  {
    id: "molokhia",
    nameAr: "ملوخية بالفراخ",
    nameEn: "Molokhia with Chicken",
    category: "mains",
    description: "ملوخية خضرا بالثوم والكزبرة، مع نص فرخة مشوية ورز شعرية.",
    descriptionEn: "Green molokhia cooked with garlic and coriander, served with half a roast chicken and vermicelli rice.",
    price: 240,
    image: "/plates/Molokheya_Egypt,_2012.jpg",
    credit: {
      author: "Ali Dashti",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/17696680/",
    },
  },
  {
    id: "hawawshi",
    nameAr: "حواوشي",
    nameEn: "Hawawshi",
    category: "mains",
    description: "عيش بلدي محشي لحمة مفرومة بالبصل والفلفل، متسوي في الفرن.",
    descriptionEn: "Baladi bread stuffed with minced beef, onion and pepper, baked until crisp.",
    price: 120,
    image: "/plates/egyptian-meatloaf.jpg",
    credit: {
      author: "Shameel mukkath",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/5191844/",
    },
  },
  {
    id: "macarona-bechamel",
    nameAr: "مكرونة بشاميل",
    nameEn: "Macarona Bechamel",
    category: "mains",
    description: "مكرونة بلحمة مفرومة وصلصة بشاميل، متسوية في الفرن.",
    descriptionEn: "Pasta baked with minced beef and a creamy bechamel sauce.",
    price: 190,
    image: "/plates/Macarona_bechamel.jpg",
    credit: {
      author: "Hilal Diken",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/38103947/",
    },
  },
  {
    id: "bamia",
    nameAr: "بامية بالفراخ",
    nameEn: "Okra with Chicken",
    category: "mains",
    description: "بامية بالطماطم والثوم مع حتت فراخ، ومعاها رز أبيض.",
    descriptionEn: "Okra stewed with tomato, garlic and chunks of chicken, served with white rice.",
    price: 220,
    image: "/plates/Bamia-Ocras_tomate_(cropped).jpg",
    credit: {
      author: "FOX",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/6063320/",
    },
  },
  {
    id: "sayadeya",
    nameAr: "صيادية سمك",
    nameEn: "Fish Sayadieh",
    category: "mains",
    description: "سمك مشوي على رز بني بالبصل والكمون، مع صلصة طحينة.",
    descriptionEn: "Grilled fish over caramelised onion rice with cumin, served with tahini sauce.",
    price: 280,
    image: "/plates/Fish_Sayadieh.jpg",
    credit: {
      author: "Sharafat Siddiqui",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/38268399/",
    },
  },
  {
    id: "taameya",
    nameAr: "طعمية",
    nameEn: "Taameya (Egyptian Falafel)",
    category: "mezze",
    description: "أربع حتت طعمية مقرمشة من الفول المدشوش، مع طحينة وخضرة.",
    descriptionEn: "Four crisp fava-bean patties, served with tahini and fresh greens.",
    price: 45,
    image: "/plates/Falafels_2.jpg",
    credit: {
      author: "Garley Gibson",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/15467275/",
    },
  },
  {
    id: "foul-medames",
    nameAr: "فول مدمس",
    nameEn: "Foul Medames",
    category: "mezze",
    description: "فول بزيت الزيتون والليمون والكمون، مع عيش بلدي وسلطة.",
    descriptionEn: "Slow-cooked fava beans with olive oil, lemon and cumin, with baladi bread.",
    price: 55,
    image: "/plates/Ful_medames.jpg",
    credit: {
      author: "Shameel mukkath",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/5191842/",
    },
  },
  {
    id: "baba-ghanoush",
    nameAr: "بابا غنوج",
    nameEn: "Baba Ghanoush",
    category: "mezze",
    description: "باذنجان مشوي بالطحينة والليمون، مع عيش بلدي محمّص.",
    descriptionEn: "Smoky grilled aubergine with tahini and lemon, with toasted baladi bread.",
    price: 65,
    image: "/plates/Baba_Ganoush_05of05_(8735238183).jpg",
    credit: {
      author: "Markus Winkler",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/19813646/",
    },
  },
  {
    id: "sambousek",
    nameAr: "سمبوسك",
    nameEn: "Sambousek",
    category: "mezze",
    description: "عجينة محشية جبنة أو لحمة مفرومة، مقلية ومقرمشة.",
    descriptionEn: "Fried pastry parcels filled with cheese or minced beef.",
    price: 70,
    image: "/plates/Sambousek_(4009290205).jpg",
    credit: {
      author: "pedro furtado",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/28902906/",
    },
  },
  {
    id: "waraq-enab",
    nameAr: "ورق عنب",
    nameEn: "Stuffed Vine Leaves",
    category: "mezze",
    description: "ورق عنب محشي رز وأعشاب بالليمون، بيتقدّم بارد.",
    descriptionEn: "Vine leaves stuffed with herbed rice and lemon, served chilled.",
    price: 90,
    image: "/plates/waraq-enab.jpg",
    credit: {
      author: "minik_tatli_sunumlarr",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/33075620/",
    },
  },
  {
    id: "waraq-enab-meat",
    nameAr: "ورق عنب باللحمة",
    nameEn: "Stuffed Vine Leaves with Meat",
    category: "mezze",
    description: "ورق عنب محشي رز ولحمة مفرومة، متسوي في صلصة الطماطم.",
    descriptionEn: "Vine leaves stuffed with rice and minced beef, cooked in tomato sauce.",
    price: 120,
    image: "/plates/waraq-enab-meat.jpg",
    credit: {
      author: "Valeria Boltneva",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/20350174/",
    },
  },
  {
    id: "shish-tawook",
    nameAr: "شيش طاووق",
    nameEn: "Shish Tawook",
    category: "grills",
    description: "أسياخ فراخ متبّلة بالزبادي والليمون، مع خضار مشوي وتومية.",
    descriptionEn: "Chicken skewers marinated in yoghurt and lemon, with grilled vegetables and garlic dip.",
    price: 290,
    image: "/plates/Shish_taouk.jpg",
    credit: {
      author: "Laxman Khadka",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/36051532/",
    },
  },
  {
    id: "hamam-mahshi",
    nameAr: "حمام محشي",
    nameEn: "Stuffed Pigeon",
    category: "grills",
    description: "حمام محشي رز وفريك، متسوي في الفرن.",
    descriptionEn: "Whole pigeon stuffed with rice and freekeh, roasted in the oven.",
    price: 340,
    image: "/plates/Hamam_mahshi.jpg",
    credit: {
      author: "Dede Elfeky",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:120820111243%D8%AA.jpg",
    },
  },
  {
    id: "mixed-grill",
    nameAr: "مشويات مشكلة",
    nameEn: "Mixed Grill",
    category: "grills",
    description: "كباب وكفتة وشيش طاووق على الفحم، مع رز وخضار مشوي.",
    descriptionEn: "Kebab, kofta and shish tawook from the charcoal grill, with rice and grilled vegetables.",
    price: 520,
    image: "/plates/Arabic_MixedGrill.jpg",
    credit: {
      author: "ENESFİLM",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/9181653/",
    },
  },
  {
    id: "basbousa",
    nameAr: "بسبوسة",
    nameEn: "Basbousa",
    category: "desserts",
    description: "بسبوسة سمنة بلدي بالسوداني، مسقية بالشربات.",
    descriptionEn: "Semolina cake with peanuts, soaked in syrup.",
    price: 70,
    image: "/plates/basbosa.jpg",
    credit: {
      author: "Codrin Alex",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/29012090/",
    },
  },
  {
    id: "konafa",
    nameAr: "كنافة",
    nameEn: "Konafa",
    category: "desserts",
    description: "كنافة ناعمة بالكريمة، مكسية بالفستق.",
    descriptionEn: "Fine konafa pastry with cream, topped with pistachio.",
    price: 85,
    image: "/plates/Künefe.jpg",
    credit: {
      author: "Mohamed Olwy",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/36691304/",
    },
  },
  {
    id: "om-ali",
    nameAr: "أم علي",
    nameEn: "Om Ali",
    category: "desserts",
    description: "أم علي بالمكسرات والقشطة، متسوية في الفرن.",
    descriptionEn: "Baked pastry pudding with nuts and cream.",
    price: 95,
    image: "/plates/Umm_Ali.jpg",
    credit: {
      author: "Fred Cherrygarden",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Om_Ali_in_Khal_el_Khalili.jpg",
    },
  },
  {
    id: "mint-tea",
    nameAr: "شاي بالنعناع",
    nameEn: "Mint Tea",
    category: "drinks",
    description: "شاي أسود بالنعناع الطازج، في كوباية زجاج.",
    descriptionEn: "Black tea brewed with fresh mint, served in a glass.",
    price: 25,
    image: "/plates/cha-mint.jpeg",
    credit: {
      author: "Masuma Rahaman",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/36228288/",
    },
  },
  {
    id: "karkade",
    nameAr: "كركديه",
    nameEn: "Karkade (Hibiscus)",
    category: "drinks",
    description: "كركديه بارد أو سخن، حسب الطلب.",
    descriptionEn: "Hibiscus infusion, served hot or iced.",
    price: 30,
    image: "/plates/karkadeh.jpg",
    credit: {
      author: "Nguyễn Tiến Thịnh",
      licence: "Pexels licence",
      licenceUrl: "https://www.pexels.com/license/",
      source: "https://www.pexels.com/photo/32566389/",
    },
  },
  {
    id: "sugarcane-juice",
    nameAr: "عصير قصب",
    nameEn: "Sugarcane Juice",
    category: "drinks",
    description: "قصب طازة معصور في المحل، بيتقدّم ساقع.",
    descriptionEn: "Fresh sugarcane pressed to order, served ice cold.",
    price: 35,
    image: "/plates/Sugarcanejuice.jpg",
    credit: {
      author: "WebTechExperts",
      licence: "Pixabay Content License",
      licenceUrl: "https://pixabay.com/service/license-summary/",
      source: "https://pixabay.com/photos/sugarcane-5388628/",
    },
  },
];

export const dishesByCategory = (category: DishCategory): Dish[] =>
  dishes.filter((dish) => dish.category === category);
