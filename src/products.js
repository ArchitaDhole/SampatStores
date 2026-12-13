
const productGroups = [
  {
    category: "कडधान्य व डाळी",
    englishCategory: "Pulses, Legumes & Lentils",
    items: [
      ["मुग", "Moong", 130, "green mung beans"],
      ["चणे", "Chana", 115, "chickpeas"],
      ["हिरवे वटाणे", "Green Peas", 100, "green peas"],
      ["सफेद वटाणे", "White Peas", 90, "white peas"],
      ["काळे वटाणे", "Black Peas", 90, "black peas"],
      ["काबुली चणा", "Kabuli Chana / Chickpeas", 140, "kabuli chickpeas"],
      ["जाडी चवळी", "Large Black-Eyed Peas", 130, "large black eyed peas"],
      ["बारीक चवळी", "Small Black-Eyed Peas", 135, "small black eyed peas"],
      ["हुळगे", "Horse Gram", 85, "horse gram legumes"],
      ["सफेद वाल", "White Field Beans", 180, "white field beans"],
      ["काळे वाल", "Black Field Beans", 130, "black field beans"],
      ["राजमा", "Rajma / Kidney Beans", 135, "red kidney beans"],
      ["मटकी (गावराण)", "Gavran Matki / Moth Beans", 140, "moth beans matki"],
      ["बारीक मटकी", "Small Matki", 240, "small moth beans"],
      ["मसूर", "Whole Masoor", 110, "whole brown lentils"],
      ["तुरी", "Whole Tur", 150, "whole pigeon peas"],
      ["मुग डाळ", "Moong Dal", 130, "split yellow moong dal"],
      ["हिरव्या सालीची मुग डाळ", "Green-Skinned Moong Dal", 140, "green split moong dal"],
      ["तुर डाळ", "Tur Dal / Split Pigeon Peas", 160, "toor dal"],
      ["चणा डाळ", "Chana Dal", 115, "chana dal split bengal gram"],
      ["मसुर डाळ", "Masoor Dal", 110, "red masoor lentils"],
      ["काळी उडदाची डाळ", "Black Urad Dal", 145, "black urad dal"],
      ["सफेद उडदाची डाळ", "White Urad Dal", 140, "white urad dal"],
      ["मटकी डाळ", "Matki Dal / Split Moth Beans", 160, "split moth beans"],
      ["शेंदाणे", "Peanuts / Groundnuts", 150, "raw peanuts"],
      ["सोयाबीन वडी", "Soybean Chunks", 160, "soya chunks"],
      ["छोटी सोयाबीन वडी", "Small Soybean Chunks", 165, "small soya chunks"],
      ["डाळ्या", "Roasted Bengal Gram", 120, "roasted bengal gram"]
    ]
  },
  {
    category: "तृणधान्य व भरडधान्य",
    englishCategory: "Cereals, Grains & Millets",
    items: [
      ["सादा तांदुळ", "Plain Rice", 35, "white rice grains"],
      ["Steam Kolam", "Steam Kolam Rice", 70, "kolam rice"],
      ["सादा सुरटी Kolam", "Plain Surti Kolam Rice", 85, "surti kolam rice"],
      ["वाडा Kolam", "Wada Kolam Rice", 90, "wada kolam rice"],
      ["Indrayani", "Indrayani Rice", 90, "indrayani rice"],
      ["अख्खा Basmati", "Whole Basmati Rice", 110, "basmati rice"],
      ["Basmati Tukda", "Broken Basmati Rice", 55, "broken basmati rice"],
      ["ज्वारी: Mini Solapuri", "Mini Solapuri Jowar", 55, "sorghum jowar grains"],
      ["ज्वारी: Dagadi (सादी)", "Plain Dagadi Jowar", 60, "white sorghum grains"],
      ["गहु: MP Sarbati", "MP Sharbati Wheat", 48, "wheat grains"],
      ["गहु: Surati", "Surati Wheat", 50, "surati wheat grains"],
      ["बाजरी: उन्हाळी", "Summer Bajra", 48, "pearl millet bajra"],
      ["बाजरी: पावसाळी", "Monsoon Bajra", 50, "pearl millet grains"],
      ["नाचणी", "Nachni / Ragi", 60, "finger millet ragi"],
      ["वरई", "Varai / Barnyard Millet", 260, "barnyard millet"],
      ["पोहे", "Pohe / Flattened Rice", 60, "flattened rice poha"],
      ["रवा", "Rava / Semolina", 48, "semolina rava"],
      ["मैदा", "Maida / All-Purpose Flour", 45, "refined wheat flour"],
      ["लापशी", "Lapsi / Broken Wheat", 60, "broken wheat"],
      ["मका पोहे", "Maka Pohe / Cornflakes", 90, "corn flakes"],
      ["साबुदाणा", "Sabudana / Tapioca Pearls", 90, "tapioca pearls sabudana"]
    ]
  },
  {
    category: "मसाले, बियाणे व सुका मेवा",
    englishCategory: "Spices, Seeds & Dry Fruits",
    items: [
      ["खुरासणी", "Niger Seeds / Khurasani", 300, "niger seeds"],
      ["जीरं", "Cumin Seeds / Jeera", 480, "cumin seeds"],
      ["मोहरी", "Mustard Seeds / Mohari", 240, "mustard seeds"],
      ["ओवा", "Carom Seeds / Ajwain", 400, "carom seeds ajwain"],
      ["बडीशेप", "Fennel Seeds / Saunf", 340, "fennel seeds"],
      ["तेज पत्ता", "Bay Leaves", 200, "dried bay leaves"],
      ["धने", "Coriander Seeds", 400, "coriander seeds"],
      ["मेथी", "Fenugreek Seeds", 200, "fenugreek seeds"],
      ["जवस", "Flaxseeds / Javas", 130, "flax seeds"],
      ["सफेद तीळ", "White Sesame Seeds", 290, "white sesame seeds"],
      ["खोबर", "Dry Coconut / Khobar", 380, "dried coconut"],
      ["खारीक", "Dried Dates / Kharik", 300, "dried dates"],
      ["चिंच", "Tamarind", 300, "tamarind"],
      ["कोकम", "Kokum", 400, "dried kokum"]
    ]
  },
  {
    category: "तेल व तूप",
    englishCategory: "Oils & Ghee",
    items: [
      ["गावरान तुप", "Country Ghee", 850, "indian desi ghee"],
      ["देवाचं तेल", "Lamp Oil / Puja Oil", 160, "traditional puja oil"],
      ["Sunflower तेल", "Sunflower Oil", 150, "sunflower cooking oil"],
      ["Palm oil", "Palm Oil", 135, "palm cooking oil"],
      ["राईच oil", "Mustard Oil / Rai Oil", 200, "mustard cooking oil"]
    ]
  },
  {
    category: "गोड पदार्थ व इतर/औषधी वस्तू",
    englishCategory: "Sweeteners & Miscellaneous",
    items: [
      ["गुळ", "Jaggery / Gul", 80, "indian jaggery blocks"],
      ["साखर", "Sugar", 65, "white sugar crystals"],
      ["खडी साखर", "Rock Sugar / Mishri", 80, "rock sugar crystals"],
      ["बाळ शाफा", "Bal Shafa", 400, "traditional herbal ingredients"],
      ["तुरटी", "Alum / Fitkari", 150, "alum crystal"],
      ["हालीम", "Garden Cress Seeds / Halim", 400, "garden cress seeds"],
      ["डींक", "Edible Gum / Gond", 400, "edible gum gond"],
      ["आंबी हळद", "Mango Ginger / Ambe Haldi", 280, "mango ginger root"],
      ["झोलम Powder", "Jholam Powder", 390, "traditional spice powder"]
    ]
  }
];

export const categories = productGroups.map((group, index) => ({
  id: index,
  name: group.category,
  english: group.englishCategory
}));

export const products = productGroups.flatMap((group, groupIndex) =>
  group.items.map(([name, english, price, image], index) => ({
    id: `${groupIndex}-${index}`,
    name,
    english,
    price,
    category: group.category,
    image
  }))
);

export default products;
