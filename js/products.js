const categories = [
  { name: "Produits naturels", icon: "fa-solid fa-leaf" },
  { name: "Compléments alimentaires", icon: "fa-solid fa-capsules" },
  { name: "Bien-être", icon: "fa-solid fa-heart-pulse" },
  { name: "Beauté", icon: "fa-solid fa-wand-magic-sparkles" },
  { name: "Soins corporels", icon: "fa-solid fa-pump-soap" },
  { name: "Tisanes", icon: "fa-solid fa-mug-hot" },
  { name: "Nutrition", icon: "fa-solid fa-apple-whole" }
];

const products = [
  {
    id: 1,
    name: "Serviettes hygiéniques Superbklean",
    category: "Soins corporels",
    price: 4000,
    oldPrice: null,
    image: "produit4000F.jpeg",
    badge: "Nouveau",
    description: "Paquet de serviettes hygiéniques Superbklean « Magnetic Energy ». Le visuel indique 8 serviettes de 300 mm.",
    features: ["8 serviettes par paquet", "Longueur indiquée : 300 mm"],
    stock: null
  },


  {
    id: 2,
    name: "Savon au charbon de bambou Longrich",
    category: "Soins corporels",
    price: 7000,
    oldPrice: 19500,
    image: "produitLLongrich17500.webp",
    badge: "Promotion",
    description: "Lot de trois savons Longrich au charbon de bambou, pour un poids total indiqué de 300 g.",
    features: ["3 savons", "100 g par savon"],
    stock: null
  },


  {
    id: 3,
    name: "Duo de brosses à dents Longrich",
    category: "Soins corporels",
    price: 1100,
    oldPrice: null,
    image: "produitlongrich1100.jfif",
    badge: null,
    description: "Deux brosses à dents Longrich présentées dans des coloris différents.",
    features: ["2 brosses à dents", "Coloris variés"],
    stock: null
  },


  {
    id: 4,
    name: "Boisson Longrich au Cordyceps et gingembre noir",
    category: "Nutrition",
    price: 2700,
    oldPrice: null,
    image: "produitlongrich2700.webp",
    badge: "Nouveau",
    description: "Boisson en canette Longrich dont l’emballage mentionne le Cordyceps militaris et le gingembre noir.",
    features: ["Boisson en canette", "Cordyceps militaris et Black Ginger indiqués sur l’emballage"],
    stock: null
  },


  {
    id: 5,
    name: "Spray buccal Longrich",
    category: "Soins corporels",
    price: 3500,
    oldPrice: null,
    image: "produitlongrich3500.webp",
    badge: null,
    description: "Spray buccal Longrich « Mouth Freshener », présenté dans un flacon aérosol de poche.",
    features: ["Spray buccal", "Format à vaporiser"],
    stock: null
  },


  {
    id: 6,
    name: "Déodorant anti transpirant",
    category: "Soins corporels",
    price: 4000,
    oldPrice: 5000,
    image: "produitlongrich4000.webp",
    badge: "Promotion",
    description: "Déodorant Longrich « Antiperspirant Dew » en format roll-on de 50 ml.",
    features: ["Format roll-on", "Contenance : 50 ml"],
    stock: null
  },


  {
    id: 7, name: "Thé Minceur Longrich",
    category: "Soins corporels",
    price: 6500,
    oldPrice: null,
    image: "produitlongrich6500.webp",
    badge: null,
    description: "Paquet de protège-slips Superbklean en coton, indiqué pour un usage quotidien. Le visuel mentionne 30 unités.",
    features: ["30 protège-slips", "Doublure en coton indiquée sur l’emballage"],
    stock: null
  },


  {
    id: 8,
    name: "Gel éclat",
    category: "Tisanes",
    price: 7500,
    oldPrice: null,
    image: "produitlongrich7500.webp",
    badge: "Nouveau",
    description: "Thé Pink Tea de la gamme NutriRich, en boîte de 15 sachets individuels (45 g au total).",
    features: ["15 sachets", "Poids net : 45 g"],
    stock: null
  },


  {
    id: 9,
    name: "Huile de Bain Olive Longrich ( 1 L)",
    category: "Soins corporels",
    price: 12000,
    oldPrice: null,
    image: "produitlongrich12000.jfif",
    badge: null,
    description: "Flacon à pompe de gel lavant pour le corps Longrich, illustré avec des feuilles sur l’étiquette.",
    features: ["Flacon à pompe", "Produit d’hygiène corporelle"],
    stock: null
  },


  {
    id: 10,
    name: "Protège-slips Superbklean 30 unités",
    category: "Soins corporels",
    price: 4000,
    oldPrice: 6000,
    image: "produitlongrich13500.webp",
    badge: "Promotion",
    description: "Protège-slips Superbklean pour le soin quotidien. Le paquet illustré indique 30 unités.",
    features: ["30 protège-slips", "Paquet Superbklean"],
    stock: null
  },


  {
    id: 11,
    name: "Glucosamine et chondroïtine Longrich",
    category: "Compléments alimentaires",
    price: 22000,
    oldPrice: null,
    image: "produitlongrich22000.jfif",
    badge: null,
    description: "Flacon Longrich de comprimés « Glucosamine and Chondroitin ». L’étiquette indique 100 comprimés.",
    features: ["Glucosamine et chondroïtine", "100 comprimés indiqués sur l’étiquette"],
    stock: null
  },


  {
    id: 12,
    name: "Gobelet Alcalin Longrich aux pierres minérales",
    category: "Bien-être",
    price: 50000,
    oldPrice: 56000,
    image: "produitlongrich50000.webp",
    badge: "Promotion", description: "Gobelet Longrich présenté dans son coffret sous le nom « Class Style Alkaline Energy Cup ».",
    features: ["Gobelet avec coffret", "Nom indiqué sur l’emballage : Class Style Alkaline Energy Cup"],
    stock: null
  },


  {
    id: 13,
    name: "Dentifrice anti-caries à la fraise pour enfants",
    category: "Soins corporels",
    price: 2000,
    oldPrice: null,
    image: "produitlongrich2000.webp",
    badge: "Nouveau", description: "Dentifrice Longrich à la fraise destiné aux enfants de 3 à 12 ans, selon l’emballage.",
    features: ["Saveur fraise", "Âge indiqué sur l’emballage : 3 à 12 ans"],
    stock: null
  },


  {
    id: 14,
    name: "Huile Longrich Snake Oil 120 ml",
    category: "Soins corporels",
    price: 6000,
    oldPrice: null,
    image: "produitlongrich6000.webp",
    badge: "Nouveau",
    description: "Huile Longrich « Snake Oil » en flacon de 120 ml.",
    features: ["Nom sur l’emballage : Snake Oil", "Contenance : 120 ml"],
    stock: null
  },


  {
    id: 15,
    name: "Duo de gels lavants Longrich",
    category: "Soins corporels",
    price: 7000,
    oldPrice: null,
    image: "produitlongrich20002.jfif",
    badge: "Nouveau",
    description: "Deux flacons de gel lavant pour le corps Longrich, présentés ensemble dans le visuel.",
    features: ["2 flacons", "Gel lavant pour le corps"],
    stock: null
  },


  {
    id: 16,
    name: "Dentifrice Longrich",
    category: "Soins corporels",
    price: 4000,
    oldPrice: null,
    image: "produitlongrich40001.jfif",
    badge: "Nouveau",
    description: "Dentifrice Longrich présenté en deux tubes dans le visuel du produit.",
    features: ["2 tubes représentés", "Dentifrice Longrich"],
    stock: null
  },


  {
    id: 17,
    name: "Huile Longrich Snake Oil",
    category: "Soins corporels",
    price: 4500,
    oldPrice: null,
    image: "produitlongrich500001.jfif",
    badge: "Nouveau",
    description: "Huile Longrich « Snake Oil ». Le visuel présente le flacon de face et de dos.",
    features: ["Nom sur l’emballage : Snake Oil", "Flacon Longrich"],
    stock: null
  },


  {
    id: 18,
    name: "Libao Longrich,gélules pour l'homme",
    category: "Compléments alimentaires",
    price: 25000,
    oldPrice: null,
    image: "produitlongrich250001.jfif",
    badge: "Nouveau",
    description: "Flacon de capsules Longrich portant le nom « Lionpower Capsules » sur l’étiquette.",
    features: ["Format capsules", "Nom indiqué sur l’étiquette : Lionpower"],
    stock: null
  },


  {
    id: 19,
    name: "Mengquian Longrich,gélules pour la femme",
    category: "Compléments alimentaires",
    price: 25000,
    oldPrice: null,
    image: "produitlongrich250003.jfif",
    badge: "Nouveau",
    description: "Flacon Longrich de capsules Mengolian, présenté en format softgels.",
    features: ["Format softgels", "Nom indiqué sur l’étiquette : Mengolian"],
    stock: null
  },
  {
    id: 20,
    name: "Chaussures Longrich",
    category: "Bien-être",
    price: 100000,
    oldPrice: null,
    image: "produitlongrich100000.jfif",
    badge: "Nouveau",
    description: "Paire de chaussures Longrich représentée sur le visuel. Contactez Bio Nature pour vérifier les pointures disponibles.",
    features: ["Pointures à confirmer", "Disponibilité à vérifier"],
    stock: null
  },


  {
    id: 21,
    name: "Capsules Cordyceps Militaris Longrich",
    category: "Compléments alimentaires",
    price: 77000,
    oldPrice: null,
    image: "produitlongrich77000.jfif",
    badge: "Nouveau",
    description: "Flacon et boîte Longrich portant la mention « Bioactive Cordyceps Militaris Capsules ».",
    features: ["Format capsules", "Cordyceps Militaris indiqué sur l’emballage"],
    stock: null
  },


  {
    id: 22,
    name: "Coffret de serviettes hygiéniques Superbklean",
    category: "Soins corporels",
    price: 56000,
    oldPrice: null,
    image: "produitlongrich56000.webp",
    badge: "Nouveau",
    description: "Coffret Superbklean contenant plusieurs paquets de serviettes hygiéniques de différentes variantes visibles sur le visuel.",
    features: ["Coffret multi-paquets", "Marque Superbklean"],
    stock: null
  },


  {
    id: 23,
    name: "LIQUEUR LONGRICH",
    category: "Beauté",
    price: 14000,
    oldPrice: null,
    image: "produitlongrich15000.jfif",
    badge: "Nouveau",
    description: "Flacon de parfum Longrich présenté dans son coffret.",
    features: ["Flacon de parfum", "Coffret inclus dans le visuel"],
    stock: null
  },


  {
    id: 24,
    name: "Anti douleur Longrich",
    category: "Soins corporels",
    price: 2000,
    oldPrice: null,
    image: "produitlongrich20002.webp",
    badge: "Nouveau",
    description: "Meilleur produit anti douleur Longrich en flacon spray de 60 ml.",
    features: ["Contenance : 60 ml", "Flacon spray"],
    stock: null
  },


  {
    id: 25,
    name: "Kit de toilette de voyage Longrich",
    category: "Soins corporels",
    price: 2000, oldPrice: null,
    image: "produitlongrich20003.webp",
    badge: "Nouveau",
    description: "Pochette Longrich d’articles de toilette en formats voyage, avec notamment des produits en sachets individuels.",
    features: ["Format voyage", "Pochette de toilette"], stock: null
  },

  {
    id: 26,
    name: "Spray anti-moustiques Longrich",
    category: "Soins corporels",
    price: 4000,
    oldPrice: null,
    image: "produitlongrich40002.jfif",
    badge: "Nouveau",
    description: "Spray Longrich dont l’étiquette indique « Anti Mosquito ».",
    features: ["Format spray", "Mention Anti Mosquito sur l’étiquette"],
    stock: null
  },


  {
    id: 27,
    name: "Thé Brown Tea Longrich",
    category: "Tisanes",
    price: 6500,
    oldPrice: null,
    image: "produitlongrich7000.jfif",
    badge: "Nouveau",
    description: "Thé Brown Tea Longrich présenté en sachets individuels dans une boîte.",
    features: ["Thé Brown Tea", "Sachets individuels"],
    stock: null
  },


  {
    id: 28,
    name: "Café Cordyceps militaris",
    category: "Nutrition",
    price: 6500,
    oldPrice: null,
    image: "produitnesc6500.jpeg",
    badge: "Nouveau",
    description: "Boîte de café instantané accompagnée de sachets individuels, telle que présentée sur l’image.",
    features: ["Café en boîte", "Sachets individuels"],
    stock: null
  },


  {
    id: 29,
    name: "Serviettes hygiéniques Superbklean 300 mm",
    category: "Soins corporels",
    price: 3500,
    oldPrice: null,
    image: "produitLLongrich3500.webp",
    badge: "Nouveau",
    description: "Paquet de serviettes hygiéniques Superbklean Magnetic Energy. L’emballage indique 8 serviettes de 300 mm, pour flux abondant ou usage de nuit.",
    features: ["8 serviettes par paquet", "Longueur : 300 mm"],
    stock: null
  },


  {
    id: 30,
    name: "Promo spéciale Longrich",
    category: "Bien-être",
    price: 50000,
    oldPrice: null,
    image: "promokit.jpeg",
    badge: "Promotion",
    description: "Offre promotionnelle Longrich affichée à 50 000 FCFA, réunissant plusieurs produits de soin, d’hygiène et de nutrition visibles sur l’image.",
    features: ["Sélection de produits Longrich", "Prix indiqué sur le visuel : 50 000 FCFA"],
    stock: null
  },


  {
    id: 31,
    name: "Kit d’adhésion Longrich Combo M",
    category: "Bien-être",
    price: 220000,
    oldPrice: null,
    image: "promokit1.jpeg",
    badge: "Nouveau",
    description: "Kit d’adhésion Combo M Longrich. L’affiche indique 220 000 FCFA et 120 PV, avec notamment des produits d’hygiène, de soin et de nutrition.",
    features: ["Combo M", "120 PV indiqués sur le visuel"],
    stock: null
  },


  {
    id: 32,
    name: "Kit d’adhésion Longrich Silver",
    category: "Bien-être",
    price: 160000,
    oldPrice: null,
    image: "promokit2.jpeg",
    badge: "Nouveau",
    description: "Kit d’adhésion Silver Longrich. L’affiche indique 160 000 FCFA et 120 PV, avec notamment des produits d’hygiène, de soin et de nutrition.",
    features: ["Silver", "120 PV indiqués sur le visuel"],
    stock: null
  },


  {
    id: 33,
    name: "Kit hygiène Superbklean",
    category: "Soins corporels",
    price: 14000,
    oldPrice: null,
    image: "produitkit14000.jpeg",
    badge: "Nouveau",
    description: "Assortiment de produits Superbklean comprenant des serviettes pour flux régulier, abondant ou léger, ainsi que des protège-slips pour usage quotidien.",
    features: ["Flux régulier : 230 mm, 10 pièces", "Flux abondant ou de nuit : 300 mm, 8 pièces", "Flux léger : 300 mm, 8 pièces", "Usage quotidien : 150 mm, 30 protège-slips"],
    stock: null
  },


  {
    id: 34,
    name: "Serviettes hygiéniques Superbklean 230 mm",
    category: "Soins corporels",
    price: 3500,
    oldPrice: null,
    image: "produitmagnetique3500.jpeg",
    badge: "Nouveau",
    description: "Paquet bleu de serviettes hygiéniques Superbklean Magnetic Energy pour flux régulier. L’emballage indique 10 serviettes de 230 mm.",
    features: ["10 serviettes par paquet", "Longueur : 230 mm"],
    stock: null
  },

  {
    id: 35,
    name: "Kit d’adhésion Longrich KR1",
    category: "Bien-être",
    price: 85000,
    oldPrice: null,
    image: "produitkit85000.jpeg",
    badge: "Nouveau",
    description: "Kit d’adhésion Longrich KR1 affiché à 85 000 FCFA et 60 PV. La composition illustrée comprend des produits d’hygiène, de soin, des thés et du calcium.",
    features: ["KR1", "60 PV indiqués sur le visuel", "Composition détaillée sur l’affiche"],
    stock: null
  },


  {
    id: 36,
    name: "Kit d’adhésion Longrich KR2",
    category: "Bien-être",
    price: 85000,
    oldPrice: null,
    image: "produit1kit85000.jpeg",
    badge: "Nouveau",
    description: "Kit d’adhésion Longrich KR2 affiché à 85 000 FCFA et 60 PV. La composition illustrée comprend notamment des dentifrices, du café Cordyceps, du lait corporel SOD et de la glucosamine.",
    features: ["KR2", "60 PV indiqués sur le visuel", "Composition détaillée sur l’affiche"],
    stock: null
  },


  {
    id: 37,
    name: "Berry Oil Longrich, capsule d'huile d'argousier",
    category: "Compléments alimentaires",
    price: 33000,
    oldPrice: null,
    image: "produitBerry33000.jpeg",
    badge: "Nouveau",
    description: "Flacon Longrich Shenxing Sea Buckthorn Berry Oil Softgels. L’étiquette indique 120 capsules de 500 mg.",
    features: ["120 capsules molles", "500 mg par capsule"],
    stock: null
  },
  {
    id: 38,
    name: "Prebiotic Soy Bean Powder Longrich, poudre de soja prébiotique",
    category: "Compléments alimentaires",
    price: 10000,
    oldPrice: null,
    image: "produitprebio10000.jpeg",
    badge: "Nouveau",
    description: "Boîte Longrich Prebiotic Soy Bean Powder en sticks individuels (10 sticks), sans OGM, formulée pour accompagner la nutrition quotidienne et le confort digestif.",
    features: ["10 sticks individuels", "Sans OGM (GMO Free)"],
    stock: null
  },
  {
    id: 39,
    name: "NutriVrich Green Tea Longrich, thé vert en sachets",
    category: "Compléments alimentaires",
    price: 6500,
    oldPrice: null,
    image: "produitthe6500.jpeg",
    badge: "Nouveau",
    description: "Boîte de thé vert Longrich NutriVrich en sachets individuels (poids net 45 g : 3 g × 15 sachets), conçue pour accompagner le bien-être et l'équilibre digestif au quotidien.",
    features: ["15 sachets infusettes", "3 g par sachet (45 g net)"],
    stock: null
  },
  {
    id: 40,
    name: "Calcium / Iron / Zinc Chewable Tablets Longrich, comprimés à croquer saveur lait",
    category: "Compléments alimentaires",
    price: 12000,
    oldPrice: null,
    image: "imgcal12000.jpeg",
    badge: "Nouveau",
    description: "Complément alimentaire Longrich Calcium / Iron / Zinc Chewable Tablets (saveur lait) associant calcium, fer et zinc pour soutenir la solidité des os et des dents, la vitalité et les défenses immunitaires. L'étiquette indique 100 comprimés de 1000 mg.",
    features: ["100 comprimés à croquer", "1000 mg par comprimé (saveur lait)"],
    stock: null
  },
  {
    id: 41,
    name: "Shampooing Éclat 2 en 1 Longrich 300 ml",
    category: "Bien-être",
    price: 7500,
    oldPrice: null,
    image: "imgcl7500.jpeg",
    badge: "Nouveau",
    description: "Flacon Longrich Cleansing & Treatment 2 in 1 Shampoo (nettoyant et traitant anti-pelliculaire) enrichi en protéine EMP et extraits de menthe poivrée. L'étiquette indique 300 ml / 10,5 FL.OZ.",
    features: ["300 ml / 10,5 FL.OZ.", "Protéine EMP & extraits de menthe poivrée", "Action nettoyante et anti-pelliculaire 2-en-1"],
    stock: null
  },
  {
    id: 42,
    name: "Rejuvenating Body Lotion Longrich, lait corporel rajeunissant",
    category: "beaute",
    price: 5000,
    oldPrice: null,
    image: "imgre5000.jpeg",
    badge: "Nouveau",
    description: "Flacon Longrich Rejuvenating Body Lotion (lait corporel rajeunissant) enrichi en collagène de serpent et extraits de céréales pour hydrater, adoucir et régénérer la peau. L'étiquette indique 165 ml.",
    features: ["165 ml", "Collagène de serpent & extraits de céréales", "Hydrate et adoucit la peau"],
    stock: null
  },
   {
    id: 43,
    name: "Vitamin C Chewable Tablet (Orange Flavour)",
    category: "Compléments alimentaires",
    price: 12000,
    oldPrice: null,
    image: "produitlongrich120001.jfif",
    badge: "Nouveau",
    description: "La vitamine C contribue au fonctionnement normal du système immunitaire et à la protection des cellules contre le stress oxydatif. L'étiquette indique 100 comprimés à croquer de 500 mg chacun, saveur orange.",
    features: ["60 comprimés à croquer", "214 mg par comprimé (saveur orange)"],
    stock: null
  },

];
