// Tablaya — menu data
// Real Egyptian dishes, real photos from Wikimedia Commons (free licences).
// Each dish carries its photo credit; the full list is in PHOTO-CREDITS.md.

export type DishCategory = "mezze" | "mains" | "grills" | "desserts" | "drinks";

export interface DishCredit {
  author: string;
  licence: string;
  licenceUrl: string;
  source: string; // Commons file page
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Egyptian_food_Koshary.jpg/960px-Egyptian_food_Koshary.jpg",
    credit: {
      author: "Dina Said",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Egyptian_food_Koshary.jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Molokheya_Egypt%2C_2012.JPG/960px-Molokheya_Egypt%2C_2012.JPG",
    credit: {
      author: "Habib M'henni",
      licence: "CC BY-SA 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Molokheya_Egypt,_2012.JPG",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Egyptian_meatloaf.jpg/960px-Egyptian_meatloaf.jpg",
    credit: {
      author: "Mkevy",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Egyptian_meatloaf.jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Macarona_bechamel.jpg/960px-Macarona_bechamel.jpg",
    credit: {
      author: "Zebi2424",
      licence: "CC0 1.0",
      licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      source: "https://commons.wikimedia.org/wiki/File:Macarona_bechamel.jpg",
    },
  },
  {
    id: "bamia",
    nameAr: "بامية باللحمة",
    nameEn: "Okra with Beef",
    category: "mains",
    description: "بامية بالطماطم والثوم مع حتت لحمة، ومعاها رز أبيض.",
    descriptionEn: "Okra stewed with tomato, garlic and chunks of beef, served with white rice.",
    price: 220,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Bamia-Ocras_tomate_%28cropped%29.JPG/960px-Bamia-Ocras_tomate_%28cropped%29.JPG",
    credit: {
      author: "Tamorlan",
      licence: "CC BY-SA 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Bamia-Ocras_tomate_(cropped).JPG",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Fish_Sayadieh.jpg/960px-Fish_Sayadieh.jpg",
    credit: {
      author: "young shanahan",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Fish_Sayadieh.jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Falafels_2.jpg/960px-Falafels_2.jpg",
    credit: {
      author: "Popo le Chien",
      licence: "CC BY-SA 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Falafels_2.jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Ful_medames.jpg",
    credit: {
      author: "Zachbe",
      licence: "CC BY-SA 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Ful_medames.jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Baba_Ganoush_05of05_%288735238183%29.jpg/960px-Baba_Ganoush_05of05_%288735238183%29.jpg",
    credit: {
      author: "Breville USA",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Baba_Ganoush_05of05_(8735238183).jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Sambousek_%284009290205%29.jpg/960px-Sambousek_%284009290205%29.jpg",
    credit: {
      author: "Charles Haynes",
      licence: "CC BY-SA 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Sambousek_(4009290205).jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Yaprak_sarma%2C_Kayseri_style.jpg/960px-Yaprak_sarma%2C_Kayseri_style.jpg",
    credit: {
      author: "E4024",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Yaprak_sarma,_Kayseri_style.jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Shish_taouk.jpg/960px-Shish_taouk.jpg",
    credit: {
      author: "Basel15 (English Wikipedia)",
      licence: "CC BY-SA 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Shish_taouk.jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Hamam_mahshi.jpg/960px-Hamam_mahshi.jpg",
    credit: {
      author: "medea_material",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Hamam_mahshi.jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Arabic_MixedGrill.JPG/960px-Arabic_MixedGrill.JPG",
    credit: {
      author: "Jpatokal",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Arabic_MixedGrill.JPG",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Basboosa.jpg/960px-Basboosa.jpg",
    credit: {
      author: "stu_spivack",
      licence: "CC BY-SA 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Basboosa.jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c8/K%C3%BCnefe.jpg",
    credit: {
      author: "elif ayse",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Künefe.jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Umm_Ali.JPG/960px-Umm_Ali.JPG",
    credit: {
      author: "Miansari66",
      licence: "CC0 1.0",
      licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      source: "https://commons.wikimedia.org/wiki/File:Umm_Ali.JPG",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/%D9%85%D8%B4%D8%B1%D9%88%D8%A8_%D8%B4%D8%A7%D9%89_%D8%A7%D9%84%D9%86%D8%B9%D9%86%D8%A7%D8%B9.jpg/960px-%D9%85%D8%B4%D8%B1%D9%88%D8%A8_%D8%B4%D8%A7%D9%89_%D8%A7%D9%84%D9%86%D8%B9%D9%86%D8%A7%D8%B9.jpg",
    credit: {
      author: "Marwa Siddig Aljally Altaueb",
      licence: "CC0 1.0",
      licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      source: "https://commons.wikimedia.org/wiki/File:مشروب_شاى_النعناع.jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Hibiscus_tea.jpg",
    credit: {
      author: "Emna Mizouni",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Hibiscus_tea.jpg",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/6/63/Sugarcanejuice.jpg",
    credit: {
      author: "Food Trails",
      licence: "CC BY-SA 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Sugarcanejuice.jpg",
    },
  },
];

export const dishesByCategory = (category: DishCategory): Dish[] =>
  dishes.filter((dish) => dish.category === category);
