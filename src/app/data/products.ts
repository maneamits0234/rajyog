import sweetCornImage from "../../assets/sweetcorn/SweetCorn.jpg";
import greenPies from "../../assets/greenpies/greenpies.jpg";
export interface Product {
  id: number;
  name: string;
  nameMarathi: string;
  category: string;
  categoryMarathi: string;
  price: number;
  originalPrice?: number;
  image: string;
  shortDescription: string;
  shortDescriptionMarathi: string;
  description: string;
  descriptionMarathi: string;
  benefits: string[];
  benefitsMarathi: string[];
  ingredients: string[];
  ingredientsMarathi: string[];
  howToUse: string;
  howToUseMarathi: string;
  inStock: boolean;
  featured?: boolean;
  phoneNumber: string;
  whatsappNumber: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Fresh Green Peas",
    nameMarathi: "ताजे ग्रीन पीस (मटार)",
    category: "Fresh Produce",
    categoryMarathi: "ताजी उत्पादने",
    price: 60,
    originalPrice: 80,
    image: greenPies,
    shortDescription: "Fresh and sweet green peas directly from local farms",
    shortDescriptionMarathi: "स्थानिक शेतातून थेट आलेले ताजे आणि गोड ग्रीन पीस",
    description: "Enjoy the natural sweetness of premium quality green peas. Harvested at peak ripeness, they are packed with nutrients, vitamins, and protein. Perfect for everyday cooking, curries, and salads.",
    descriptionMarathi: "थेट शेतातून निवडलेले प्रीमियम दर्जाचे ताजे ग्रीन पीस (ताजे मटार). जीवनसत्त्वे, फायबर आणि प्रथिनांनी समृद्ध असलेले हे मटार स्वयंपाक, उसळ आणि सॅलडसाठी अतिशय उत्तम आहेत. रासायनिक प्रक्रिया न केलेले आणि ताजे.",
    benefits: [
      "100% Fresh and Handpicked",
      "Rich in dietary fiber and vitamins",
      "No added chemical preservatives",
      "Sweet and delicious natural taste"
    ],
    benefitsMarathi: [
      "100% ताजे आणि हाताने निवडलेले",
      "फायबर आणि जीवनसत्त्वे मुबलक प्रमाणात",
      "कोणतेही रासायनिक प्रिझर्व्हेटिव्ह्ज नाहीत",
      "नैसर्गिकरित्या गोड आणि चविष्ट"
    ],
    ingredients: ["100% Fresh Green Peas"],
    ingredientsMarathi: ["100% ताजे ग्रीन पीस (मटार)"],
    howToUse: "Keep in a cool, dry place. Wash thoroughly before use. Ideal for making peas curry, pulao, or eating fresh.",
    howToUseMarathi: "थंड आणि कोरड्या जागी ठेवा. वापरण्यापूर्वी स्वच्छ धुवून घ्या. मटार उसळ, पुलाव किंवा भाजी बनवण्यासाठी वापरा.",
    inStock: true,
    featured: true,
    phoneNumber: "9765125375",
    whatsappNumber: "9765125375"
  },
  {
    id: 2,
    name: "Sweet Corn",
    nameMarathi: "ताजे स्वीट कॉर्न (मका कणीस)",
    category: "Fresh Produce",
    categoryMarathi: "ताजी उत्पादने",
    price: 40,
    originalPrice: 50,
    image: sweetCornImage,
    shortDescription: "Juicy, golden sweet corn cobs fresh from the farm",
    shortDescriptionMarathi: "थेट शेतातून आलेले रसाळ आणि गोड स्वीट कॉर्न कणीस",
    description: "Premium quality sweet corn harvested at the perfect time to preserve its natural sweetness and juicy texture. Extremely versatile, healthy, and delicious.",
    descriptionMarathi: "गोड आणि रसाळ चवीचे ताजे स्वीट कॉर्न. जीवनसत्त्वे आणि फायबरने समृद्ध असलेले हे मका कणीस वाफवून, भाजून किंवा सॅलड आणि सूपमध्ये वापरण्यासाठी अत्यंत उत्तम आहेत.",
    benefits: [
      "Naturally sweet and juicy",
      "Excellent source of energy & fiber",
      "Freshly harvested from local fields",
      "High in vitamins and minerals"
    ],
    benefitsMarathi: [
      "नैसर्गिकरित्या गोड आणि रसाळ",
      "ऊर्जा आणि फायबरचा उत्कृष्ट स्रोत",
      "थेट शेतातून ताजे काढलेले",
      "जीवनसत्त्वे आणि खनिजांनी समृद्ध"
    ],
    ingredients: ["100% Fresh Sweet Corn Cobs"],
    ingredientsMarathi: ["100% ताजे स्वीट कॉर्न (मका कणीस)"],
    howToUse: "Can be boiled, roasted, or used in salads, soups, and curries. Store in the refrigerator to keep fresh.",
    howToUseMarathi: "उकळून, भाजून किंवा सॅलड, सूप आणि भाजीत वापरू शकता. ताजे ठेवण्यासाठी रेफ्रिजरेटरमध्ये साठवा.",
    inStock: true,
    featured: true,
    phoneNumber: "9765125375",
    whatsappNumber: "9765125375"
  },
  {
    id: 3,
    name: "Farm Fresh Eggs",
    nameMarathi: "गावरान ताजी अंडी",
    category: "Poultry",
    categoryMarathi: "गावरान अंडी",
    price: 180,
    originalPrice: 210,
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZ2dzJTIwYmFza2V0fGVufDF8fHx8MTc3NTIwNTAwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    shortDescription: "High-protein, fresh and farm-pure eggs (30 Eggs Crate)",
    shortDescriptionMarathi: "उच्च प्रथिनयुक्त, ताजी आणि थेट फार्मवरील शुद्ध गावरान अंडी",
    description: "Fresh, healthy and high-quality eggs from well-nourished poultry. Cleaned, graded, and handled with care to ensure the highest standards of safety and freshness.",
    descriptionMarathi: "उत्कृष्ट पोषणासह वाढवलेल्या कोंबड्यांची ताजी आणि उच्च दर्जाची अंडी. प्रथिनांचा उत्तम स्रोत. सुरक्षित आणि ताजी अंडी थेट तुमच्यापर्यंत पोहोचवली जातात. (३० अंड्यांचा क्रेट)",
    benefits: [
      "Rich in high-quality protein",
      "Contains essential amino acids & vitamins",
      "Freshly collected daily from our farm",
      "Strict quality and cleanliness control"
    ],
    benefitsMarathi: [
      "उच्च दर्जाच्या प्रथिनांनी (Protein) समृद्ध",
      "आवश्यक अ‍ॅमिनो अ‍ॅसिड आणि जीवनसत्त्वे",
      "दररोज ताजी गोळा केलेली अंडी",
      "स्वच्छ आणि सुरक्षित हाताळणी"
    ],
    ingredients: ["Fresh Farm Eggs"],
    ingredientsMarathi: ["ताजी फार्म अंडी"],
    howToUse: "Store in a cool place or refrigerator. Boil, scramble, or use in baking and cooking.",
    howToUseMarathi: "थंड जागी किंवा रेफ्रिजरेटरमध्ये ठेवा. उकळून, भुर्जी बनवून किंवा वेगवेगळ्या पदार्थांमध्ये वापरा.",
    inStock: true,
    featured: true,
    phoneNumber: "9765125375",
    whatsappNumber: "9765125375"
  },
  {
    id: 4,
    name: "Organic Wheat",
    nameMarathi: "लोकवन सेंद्रिय गहू",
    category: "Grains",
    categoryMarathi: "धान्य व कडधान्य",
    price: 45,
    originalPrice: 55,
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVhdCUyMGdyYWluc3xlbnwxfHx8fDE3NzUyMDUwMDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    shortDescription: "Premium quality organic wheat for soft, healthy rotis",
    shortDescriptionMarathi: "मऊ आणि चविष्ट चपात्यांसाठी प्रीमियम प्रतीचा सेंद्रिय लोकवन गहू",
    description: "Pure organic wheat grown without harmful pesticides. Gives you soft, nutritious, and delicious rotis/chapatis packed with natural dietary fiber.",
    descriptionMarathi: "कोणत्याही रासायनिक खतांशिवाय आणि कीटकनाशकांशिवाय पिकवलेला शुद्ध सेंद्रिय लोकवन गहू. फायबरने समृद्ध, पचनास हलका आणि मऊ व स्वादिष्ट चपात्यांसाठी अत्यंत योग्य.",
    benefits: [
      "Grown without chemical pesticides",
      "Rich in natural dietary fiber",
      "High nutrition value and energy provider",
      "Perfect for soft, fluffy chapatis"
    ],
    benefitsMarathi: [
      "रासायनिक कीटकनाशकांशिवाय नैसर्गिकरित्या पिकवलेला",
      "नैसर्गिक डाएटरी फायबरने समृद्ध",
      "उच्च पोषणमूल्ये आणि आरोग्यासाठी उत्तम",
      "मऊ आणि चविष्ट चपात्यांसाठी सर्वोत्तम"
    ],
    ingredients: ["100% Organic Wheat Grains"],
    ingredientsMarathi: ["100% सेंद्रिय गहू"],
    howToUse: "Clean and grind into fine flour for making chapatis, rotis, parathas, and other bakery items.",
    howToUseMarathi: "स्वच्छ करून गिरणीतून दळून घ्या आणि मऊ चपाती, पराठा किंवा इतर पिठाचे पदार्थ बनवण्यासाठी वापरा.",
    inStock: true,
    featured: false,
    phoneNumber: "9765125375",
    whatsappNumber: "9765125375"
  },
  {
    id: 5,
    name: "Organic Jaggery",
    nameMarathi: "केमिकल-मुक्त सेंद्रिय गूळ",
    category: "Organic Sweets",
    categoryMarathi: "सेंद्रिय गूळ व हळद",
    price: 70,
    originalPrice: 90,
    image: "https://images.unsplash.com/photo-1608228079906-4a34b22361dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYWdnZXJ5fGVufDF8fHx8MTc3NTIwNTAwNHww&ixlib=rb-4.1.0&q=80&w=1080",
    shortDescription: "Chemical-free, natural organic jaggery",
    shortDescriptionMarathi: "केमिकल-मुक्त, नैसर्गिक आणि आरोग्यासाठी फायदेशीर सेंद्रिय गूळ",
    description: "Traditionally made organic jaggery without any chemicals or clarifying agents. A healthy and delicious alternative to refined sugar, rich in iron and minerals.",
    descriptionMarathi: "कोणत्याही रसायनांशिवाय पारंपारिक पद्धतीने बनवलेला शुद्ध सेंद्रिय गूळ. रिफाइंड साखरेला एक उत्तम आणि निरोगी पर्याय. लोह (Iron) आणि आवश्यक खनिजांनी समृद्ध.",
    benefits: [
      "100% Chemical-free processing",
      "Rich in iron and vital minerals",
      "Improves digestion naturally",
      "Great natural immunity booster"
    ],
    benefitsMarathi: [
      "100% केमिकल-मुक्त आणि नैसर्गिक प्रक्रिया",
      "लोह आणि खनिजांचा समृद्ध स्रोत",
      "नैसर्गिकरित्या पचनक्रिया सुधारण्यास मदत करते",
      "रोगप्रतिकारक शक्ती वाढवते"
    ],
    ingredients: ["100% Organic Sugarcane Juice"],
    ingredientsMarathi: ["100% सेंद्रिय उसाचा रस"],
    howToUse: "Use as a sweetener in tea, milk, desserts, and daily cooking as a healthy alternative to sugar.",
    howToUseMarathi: "साखरेऐवजी चहा, दूध, गोड पदार्थ आणि दैनंदिन स्वयंपाकात गोडवा आणण्यासाठी वापरा.",
    inStock: true,
    featured: false,
    phoneNumber: "9765125375",
    whatsappNumber: "9765125375"
  },
  {
    id: 6,
    name: "Organic Turmeric Powder",
    nameMarathi: "सेंद्रिय हळद पावडर",
    category: "Organic Spices",
    categoryMarathi: "सेंद्रिय गूळ व हळद",
    price: 249,
    originalPrice: 299,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJtZXJpYyUyMHBvd2RlcnxlbnwxfHx8fDE3NzUyMDUwMDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    shortDescription: "Pure organic turmeric powder with high curcumin content",
    shortDescriptionMarathi: "उच्च कुरकुमीन प्रमाण असलेली शुद्ध सेंद्रिय हळद पावडर",
    description: "100% pure and organic turmeric powder sourced from certified organic farms. Rich in curcumin, this spice is a powerhouse of antioxidants and health benefits.",
    descriptionMarathi: "100% शुद्ध आणि सेंद्रिय हळद पावडर, थेट आमच्या शेतातून मिळवलेली. उच्च कुरकुमीनयुक्त, अँटीऑक्सिडंट्स आणि औषधी गुणधर्मांनी समृद्ध.",
    benefits: [
      "High Curcumin content (natural color & taste)",
      "Natural anti-inflammatory agent",
      "Boosts immunity and skin health",
      "Chemical-free organic farming"
    ],
    benefitsMarathi: [
      "उच्च कुरकुमीनचे प्रमाण",
      "नैसर्गिक दाहकविरोधी गुणधर्म",
      "रोगप्रतिकारक शक्ती आणि त्वचा निरोगी ठेवते",
      "रसायनमुक्त शेतीतून उत्पादित"
    ],
    ingredients: ["100% Organic Turmeric"],
    ingredientsMarathi: ["100% सेंद्रिय हळद"],
    howToUse: "Use in cooking, milk, or warm water for health benefits.",
    howToUseMarathi: "घरगुती स्वयंपाकात मसाला म्हणून वापरा किंवा कोमट दुधात टाकून प्या.",
    inStock: true,
    featured: false,
    phoneNumber: "9765125375",
    whatsappNumber: "9765125375"
  }
];

export const contactInfo = {
  phone: "+91 97651 25375",
  whatsapp: "919765125375",
  email: "rajyogagrotraders@gmail.com",
  address: "Rajyog Traders, Kolhapur, Maharashtra",
  addressMarathi: "राजयोग ट्रेडर्स, कोल्हापूर, महाराष्ट्र"
};

export const foundationInfo = {
  name: "Rajyog Traders",
  nameMarathi: "राजयोग ट्रेडर्स",
  tagline: "Quality Agricultural Products at Best Price",
  taglineMarathi: "योग्य दरात व दर्जेदार माल मिळेल.",
  description: "Rajyog Traders is dedicated to providing high-quality agricultural products directly from farms. We supply fresh green peas, sweet corn, eggs, wheat, and organic jaggery, ensuring quality and freshness.",
  descriptionMarathi: "राजयोग ट्रेडर्स हे थेट शेतातून उच्च दर्जाचे कृषी उत्पादने पुरवण्यासाठी समर्पित आहेत. आम्ही ताजे ग्रीन पीस, स्वीट कॉर्न, गावरान अंडी, सेंद्रिय गहू आणि गूळ पुरवतो, जे गुणवत्ता आणि ताजेपणा सुनिश्चित करतात. शेतकऱ्यांचा विश्वास आणि ग्राहकांचे समाधान हेच आमचे ध्येय आहे."
};
