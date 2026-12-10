/* =========================================================
   RHINO MASTER COMPANY - Interactive Catalog, Guide & i18n
   ========================================================= */

const PRODUCTS = [
  {
    id: "npk-16-16-8",
    category: "granular",
    type: "fertilizer",
    image: "assets/images/product-fertilizer.jpg",
    size: "50 kg",
    formula: "NPK 16-16-8 + TE",
    name: {
      km: "ជីរីណូ NPK 16-16-8+TE",
      en: "RHINO NPK 16-16-8 + TE"
    },
    desc: {
      km: "ជីគ្រាប់រលាយលឿន ជួយបង្កើនឫស បែកគុម្ពខ្លាំង និងធ្វើឱ្យដើមរឹងមាំ។",
      en: "Fast-dissolving compound granules promoting vigorous root growth, strong tillering, and sturdy stems."
    },
    crops: {
      km: ["ស្រូវ", "ពោត", "ដំឡូងមី", "ដំណាំហូបផ្លែ"],
      en: ["Rice", "Corn", "Cassava", "Fruit Trees"]
    },
    activeIngredient: {
      km: "អាសូត (N) 16% · ផូស្វ័រ (P₂O₅) 16% · ប៉ូតាស្យូម (K₂O) 8% + មីក្រូសារធាតុ (TE)",
      en: "Nitrogen (N) 16% · Phosphorus (P₂O₅) 16% · Potassium (K₂O) 8% + Trace Elements"
    },
    dosage: {
      km: "ស្រូវ៖ ១៥០–២០០ គីឡូក្រាម/ហិកតា (បាចលើកទី១ និងលើកទី២)។ ដំណាំហូបផ្លែ៖ ៣០០–៥០០ ក្រាម/ដើម។",
      en: "Rice: 150–200 kg/ha (basal & early tillering). Fruit trees: 300–500 g/tree around canopy drip line."
    },
    precautions: {
      km: "ទុកដាក់ក្នុងកន្លែងស្ងួត មិនត្រូវថ្ងៃផ្ទាល់ និងបិទមាត់បាវឱ្យជិតក្រោយប្រើ។",
      en: "Store in a cool, dry warehouse away from direct sunlight. Reseal bag tightly after opening."
    }
  },
  {
    id: "urea-46-0-0",
    category: "granular",
    type: "fertilizer",
    image: "assets/images/product-fertilizer.jpg",
    size: "50 kg",
    formula: "UREA 46-0-0",
    name: {
      km: "ជីរីណូ អ៊ុយរ៉េ 46-0-0",
      en: "RHINO UREA 46-0-0"
    },
    desc: {
      km: "ជីអាសូតកំហាប់ខ្ពស់ ជួយឱ្យស្លឹកខៀវស្រស់ លូតលាស់លឿន និងបង្កើនគុម្ពដំណាំ។",
      en: "High-purity prilled nitrogen fertilizer for rapid vegetative canopy growth and lush green foliage."
    },
    crops: {
      km: ["ស្រូវ", "ពោត", "បន្លែយកស្លឹក", "អំពៅ"],
      en: ["Rice", "Corn", "Leafy Vegetables", "Sugarcane"]
    },
    activeIngredient: {
      km: "អាសូតសុទ្ធ (N) 46% គ្រាប់សល្អ រលាយពេញលេញ",
      en: "Total Nitrogen (N) 46% high-purity soluble prills"
    },
    dosage: {
      km: "ស្រូវ៖ ៥០–១០០ គីឡូក្រាម/ហិកតា អាយុ ១២–១៥ ថ្ងៃ ឬលាយជាមួយជី NPK 16-16-8។",
      en: "Rice: 50–100 kg/ha at 12–15 DAS or blended with NPK 16-16-8."
    },
    precautions: {
      km: "ជៀសវាងបាចពេលមេឃភ្លៀងខ្លាំង ឬពេលដីស្ងួតហួតហែងគ្មានទឹក។",
      en: "Avoid applying right before heavy flooding or on completely dry soil without moisture."
    }
  },
  {
    id: "potash-15-5-25",
    category: "granular",
    type: "fertilizer",
    image: "assets/images/product-fertilizer.jpg",
    size: "25 kg",
    formula: "NPK 15-5-25 + TE",
    name: {
      km: "ជីរីណូ ប៉ូតាស 15-5-25+TE",
      en: "RHINO POTASH 15-5-25 + TE"
    },
    desc: {
      km: "រូបមន្តប៉ូតាស្យូមខ្ពស់ សម្រាប់ដំណាក់កាលផ្លែ និងបំពេញគ្រាប់ ជួយឱ្យផ្លែផ្អែម និងទម្ងន់ធ្ងន់។",
      en: "High-potassium finisher formula enhancing grain filling, fruit sweetness, color, and shelf life."
    },
    crops: {
      km: ["ទុរេន", "ស្វាយ", "ស្រូវ (វគ្គផើម)", "ដំឡូងមី"],
      en: ["Durian", "Mango", "Rice (Panicle)", "Cassava"]
    },
    activeIngredient: {
      km: "N 15% · P₂O₅ 5% · K₂O 25% + MgO, S, Boron",
      en: "N 15% · P₂O₅ 5% · K₂O 25% + MgO, Sulfur & Boron"
    },
    dosage: {
      km: "ស្រូវវគ្គផើម៖ ១០០ គីឡូក្រាម/ហិកតា។ ទុរេន/ស្វាយ៖ ៥០០–១០០០ ក្រាម/ដើម មុនប្រមូលផល។",
      en: "Rice panicle initiation: 100 kg/ha. Durian/Mango: 500–1000 g/tree during fruit development."
    },
    precautions: {
      km: "បាចជុំវិញគល់តាមគែមម្លប់ស្លឹក មិនត្រូវបាចប៉ះគល់ផ្ទាល់ឡើយ។",
      en: "Broadcast evenly around the canopy drip line; avoid direct contact with the trunk."
    }
  },
  {
    id: "humic-amino",
    category: "foliar",
    type: "fertilizer",
    image: "assets/images/product-fertilizer.jpg",
    size: "1 L",
    formula: "Humic 18% + Amino + Seaweed",
    name: {
      km: "ជីទឹករីណូ ហ៊ុយមិច អាមីណូ ប្រូ",
      en: "RHINO HUMIC AMINO PRO"
    },
    desc: {
      km: "ជីទឹកជំនួយឫស ស្តារដើមក្រោយប្រមូលផល កាត់បន្ថយភាពតានតឹងពីកម្តៅ និងជំរុញពន្លកផ្កា។",
      en: "Bio-stimulant foliar & drench solution boosting root mass, stress recovery, and flowering vigor."
    },
    crops: {
      km: ["ស្រូវ", "ទុរេន", "ស្វាយ", "បន្លែគ្រប់ប្រភេទ"],
      en: ["Rice", "Durian", "Mango", "All Vegetables"]
    },
    activeIngredient: {
      km: "Humic Acid 18% · Amino Acid 12% · Seaweed Extract + Zinc",
      en: "Humic Acid 18% · Amino Acid 12% · Seaweed Extract + Chelated Zinc"
    },
    dosage: {
      km: "លាយ ២៥–៣០ មីលីលីត្រ ក្នុងទឹក ២០ លីត្រ បាញ់លើស្លឹក ឬស្រោចគល់រៀងរាល់ ៧–១០ ថ្ងៃ។",
      en: "Dilute 25–30 ml per 20L water; foliar spray or root drench every 7–10 days."
    },
    precautions: {
      km: "ក្រឡុកដបឱ្យសព្វមុនប្រើ និងបាញ់នៅពេលព្រឹកព្រលឹម ឬពេលល្ងាចត្រជាក់។",
      en: "Shake bottle well before mixing. Apply during cool morning or late afternoon hours."
    }
  },
  {
    id: "rhino-aba",
    category: "insecticide",
    type: "pesticide",
    image: "assets/images/product-pesticide.jpg",
    size: "500 ml / 1 L",
    formula: "Abamectin 3.6% EC",
    name: {
      km: "ថ្នាំរីណូ-អាបា 3.6EC",
      en: "RHINO-ABA 3.6EC"
    },
    desc: {
      km: "ថ្នាំសម្លាប់សត្វល្អិត និងមមាច ដង្កូវមូរស្លឹក ដង្កូវស៊ីរូងដើម និងកណ្ដៀរក្រហមយ៉ាងមានប្រសិទ្ធភាព។",
      en: "Broad-spectrum insecticide & miticide targeting leaf folders, thrips, red spider mites, and stem borers."
    },
    crops: {
      km: ["ស្រូវ", "ស្វាយ", "ទុរេន", "ម្ទេស-បន្លែ"],
      en: ["Rice", "Mango", "Durian", "Chili & Vegetables"]
    },
    activeIngredient: {
      km: "Abamectin 3.6% w/v EC (រូបមន្តជ្រាបចូលស្លឹក)",
      en: "Abamectin 3.6% w/v EC (Translaminar action)"
    },
    dosage: {
      km: "លាយ ១៥–២០ មីលីលីត្រ ក្នុងទឹក ២០ លីត្រ បាញ់ឱ្យសព្វស្លឹកពេលសង្កេតឃើញសត្វល្អិតបំផ្លាញ។",
      en: "Mix 15–20 ml per 20L water. Spray evenly on foliage at first sign of pest infestation."
    },
    precautions: {
      km: "ពាក់ស្រោមដៃ ម៉ាស់ការពារពេលបាញ់ និងឈប់ប្រើ ៧–១៤ ថ្ងៃមុនប្រមូលផល។",
      en: "Wear protective gloves and mask during application. Observe 7–14 days pre-harvest interval."
    }
  },
  {
    id: "rhino-cyper",
    category: "insecticide",
    type: "pesticide",
    image: "assets/images/product-pesticide.jpg",
    size: "1 L",
    formula: "Cypermethrin 25% EC",
    name: {
      km: "ថ្នាំរីណូ-សាយពើ 25EC",
      en: "RHINO-CYPER 25EC"
    },
    desc: {
      km: "សម្លាប់ដង្កូវកាច់គុម្ព ដង្កូវហ្វូង និងចៃបៃតងបានលឿនទាន់ចិត្ត មានសកម្មភាពការពារយូរ។",
      en: "Fast-acting contact & stomach insecticide controlling armyworms, caterpillars, aphids, and borers."
    },
    crops: {
      km: ["ស្រូវ", "ពោត", "ស្ពៃ", "សណ្តែក"],
      en: ["Rice", "Corn", "Brassicas", "Legumes"]
    },
    activeIngredient: {
      km: "Cypermethrin 25% w/v EC",
      en: "Cypermethrin 25% w/v EC"
    },
    dosage: {
      km: "លាយ ២០–២៥ មីលីលីត្រ ក្នុងទឹក ២០ លីត្រ (ឬ ៥០០ មីលីលីត្រ/ហិកតា)។",
      en: "Mix 20–25 ml per 20L sprayer tank (approx. 500 ml/ha)."
    },
    precautions: {
      km: "ហាមបាញ់ជិតប្រភពទឹកចិញ្ចឹមត្រី និងរក្សាទុកឱ្យឆ្ងាយពីដៃកុមារ។",
      en: "Keep away from fish ponds and waterways. Store locked out of reach of children."
    }
  },
  {
    id: "rhino-azox",
    category: "fungicide",
    type: "pesticide",
    image: "assets/images/product-pesticide.jpg",
    size: "500 ml",
    formula: "Azoxystrobin + Difenoconazole",
    name: {
      km: "ថ្នាំរីណូ-អាហ្សុក ថប",
      en: "RHINO-AZOX TOP 32.5SC"
    },
    desc: {
      km: "ថ្នាំការពារ និងព្យាបាលជំងឺផ្សិតពីរមុខ ជំងឺរលាកស្រទាប់ ជំងឺអុចត្នោត ផ្សិតផ្កា និងជំងឺរលួយផ្លែ។",
      en: "Dual-action systemic fungicide protecting against rice blast, sheath blight, anthracnose, and fruit rot."
    },
    crops: {
      km: ["ស្រូវ", "ទុរេន", "ស្វាយ", "ឪឡឹក-ត្រសក់"],
      en: ["Rice", "Durian", "Mango", "Melons & Cucurbits"]
    },
    activeIngredient: {
      km: "Azoxystrobin 20% + Difenoconazole 12.5% SC",
      en: "Azoxystrobin 20% + Difenoconazole 12.5% SC"
    },
    dosage: {
      km: "លាយ ១៥–២០ មីលីលីត្រ ក្នុងទឹក ២០ លីត្រ បាញ់ការពារមុនពេលផ្កា ឬពេលចាប់ផ្តើមមានស្នាមជំងឺ។",
      en: "Mix 15–20 ml per 20L water. Apply preventively at pre-flowering or first disease symptoms."
    },
    precautions: {
      km: "បាញ់ប្តូរវេនជាមួយថ្នាំផ្សិតផ្សេងទៀត ដើម្បីការពារការស៊ាំថ្នាំរបស់ផ្សិត។",
      en: "Rotate with different FRAC group fungicides to prevent fungal resistance."
    }
  },
  {
    id: "rhino-clear",
    category: "herbicide",
    type: "pesticide",
    image: "assets/images/product-pesticide.jpg",
    size: "1 L / 4 L",
    formula: "Glyphosate IPA 48% SL",
    name: {
      km: "ថ្នាំស្មៅរីណូ-ឃ្លៀរ 480SL",
      en: "RHINO-CLEAR 480SL"
    },
    desc: {
      km: "ថ្នាំកំចាត់ស្មៅចង្រៃទាំងស្មៅស្លឹកតូច និងស្មៅស្លឹកធំ រលួយដល់គល់ឫស សម្រាប់សម្អាតចម្ការ។",
      en: "Systemic post-emergence herbicide eliminating annual and perennial grasses and broadleaf weeds down to the roots."
    },
    crops: {
      km: ["ដីចម្ការមុនដាំ", "ចម្ការកៅស៊ូ", "ចម្ការស្វាយ-ទុរេន"],
      en: ["Pre-Planting Land Prep", "Rubber", "Orchard Inter-rows"]
    },
    activeIngredient: {
      km: "Glyphosate Isopropylamine Salt 48% w/v SL",
      en: "Glyphosate Isopropylamine Salt 48% w/v SL"
    },
    dosage: {
      km: "លាយ ១០០–១៥០ មីលីលីត្រ ក្នុងទឹក ២០ លីត្រ បាញ់លើស្មៅកំពុងលូតលាស់ល្អ ពេលមេឃស្រឡះ។",
      en: "Mix 100–150 ml per 20L clean water. Spray onto actively growing weeds during dry weather."
    },
    precautions: {
      km: "ប្រើប្រាស់ដោយប្រុងប្រយ័ត្ន ជៀសវាងកុំឱ្យខ្យល់បក់ត្រូវស្លឹក ឬផ្នែកបៃតងនៃដំណាំ។",
      en: "Avoid spray drift onto green leaves or young bark of crops; use a protective nozzle hood."
    }
  }
];

const GUIDE_DATA = {
  rice: {
    km: [
      {
        step: "១",
        title: "ដំណាក់កាលលូតលាស់ និងបែកគុម្ព (១០–២៥ ថ្ងៃ)",
        desc: "ជំរុញឫសឱ្យចាក់ជ្រៅ បែកគុម្ពច្រើន និងការពារដង្កូវមូរស្លឹក ឬមមាចត្នោត។",
        products: "RHINO NPK 16-16-8+TE (១៥០គក្រ/ហត) + RHINO-ABA 3.6EC"
      },
      {
        step: "២",
        title: "ដំណាក់កាលផើម និងចេញកួរ (៤០–៥៥ ថ្ងៃ)",
        desc: "បង្កើនចំនួនផ្កា ជំនួយកួរវែង និងការពារជំងឺរលាកស្រទាប់ ឬអុចត្នោត។",
        products: "RHINO POTASH 15-5-25+TE (១០០គក្រ/ហត) + RHINO-AZOX TOP"
      },
      {
        step: "៣",
        title: "ដំណាក់កាលដាក់គ្រាប់ និងទុំ (៦៥–៨៥ ថ្ងៃ)",
        desc: "ជួយឱ្យគ្រាប់ស្រូវពេញល្អ គ្មានគ្រាប់ស្កក ទម្ងន់ធ្ងន់ និងពណ៌ភ្លឺស្អាត។",
        products: "RHINO HUMIC AMINO PRO (២៥មល/២០ល) + RHINO-CYPER 25EC"
      }
    ],
    en: [
      {
        step: "1",
        title: "Vegetative & Tillering Stage (10–25 DAS)",
        desc: "Build deep root systems, maximize tiller count, and prevent early leaf folders and hoppers.",
        products: "RHINO NPK 16-16-8+TE (150 kg/ha) + RHINO-ABA 3.6EC"
      },
      {
        step: "2",
        title: "Panicle Initiation & Booting (40–55 DAS)",
        desc: "Strengthen panicle development and protect foliage from sheath blight and rice blast.",
        products: "RHINO POTASH 15-5-25+TE (100 kg/ha) + RHINO-AZOX TOP"
      },
      {
        step: "3",
        title: "Grain Filling & Ripening (65–85 DAS)",
        desc: "Maximize grain weight, reduce unfilled grains, and safeguard against late pests.",
        products: "RHINO HUMIC AMINO PRO (25 ml/20L) + RHINO-CYPER 25EC"
      }
    ]
  },
  fruit: {
    km: [
      {
        step: "១",
        title: "ស្តារដើម និងបំប៉នស្លឹកថ្មី",
        desc: "ក្រោយប្រមូលផល សម្អាតស្មៅជុំវិញចម្ការ និងផ្តល់អាហារបំប៉នស្តារដើមឱ្យរឹងមាំ។",
        products: "RHINO-CLEAR 480SL + RHINO NPK 16-16-8+TE + HUMIC AMINO"
      },
      {
        step: "២",
        title: "វគ្គចេញផ្កា និងកាន់ផ្លែ",
        desc: "ការពារជំងឺផ្សិតលើផ្កា និងសត្វល្អិតបំផ្លាញទងផ្កា ជួយឱ្យកាន់ផ្លែជាប់ល្អ។",
        products: "RHINO-AZOX TOP (១៥មល/២០ល) + RHINO-ABA 3.6EC"
      },
      {
        step: "៣",
        title: "វគ្គបំប៉នសាច់ផ្លែ និងគុណភាព",
        desc: "បង្កើនទម្ងន់ ពណ៌សម្បុរផ្លែ និងរសជាតិផ្អែមឈ្ងុយឆ្ងាញ់តាមតម្រូវការទីផ្សារ។",
        products: "RHINO POTASH 15-5-25+TE (៥០០–៨០០ក្រាម/ដើម)"
      }
    ],
    en: [
      {
        step: "1",
        title: "Post-Harvest Recovery & Flushing",
        desc: "Clear orchard weeds and replenish tree reserves for vigorous new canopy flushes.",
        products: "RHINO-CLEAR 480SL + RHINO NPK 16-16-8+TE + HUMIC AMINO"
      },
      {
        step: "2",
        title: "Flowering & Fruit Set",
        desc: "Protect blossoms from anthracnose and thrips to maximize healthy fruit retention.",
        products: "RHINO-AZOX TOP (15 ml/20L) + RHINO-ABA 3.6EC"
      },
      {
        step: "3",
        title: "Fruit Enlargement & Quality",
        desc: "Boost pulp thickness, brix sweetness, and uniform fruit size for premium market price.",
        products: "RHINO POTASH 15-5-25+TE (500–800 g/tree)"
      }
    ]
  },
  veg: {
    km: [
      {
        step: "១",
        title: "រៀបចំដី និងដាំកូន (ថ្ងៃទី ១–១៤)",
        desc: "ជំរុញឫសឆាប់ចាប់ដី កាត់បន្ថយការរលួយគល់កូនដំណាំថ្មី។",
        products: "RHINO HUMIC AMINO PRO (ស្រោចគល់) + RHINO NPK 16-16-8+TE"
      },
      {
        step: "២",
        title: "លូតលាស់ដើម និងស្លឹក (ថ្ងៃទី ១៥–៣០)",
        desc: "បន្ថែមអាសូតឱ្យស្លឹកធំស្រស់ និងការពារដង្កូវស៊ីស្លឹក-ចៃ។",
        products: "RHINO UREA 46-0-0 + RHINO-CYPER 25EC / RHINO-ABA"
      },
      {
        step: "៣",
        title: "ប្រមូលផលជាបន្តបន្ទាប់",
        desc: "ការពារផ្សិតលើស្លឹក និងបំប៉នផ្លែឱ្យរលោងស្អាត ដោយគោរពរយៈពេលឈប់បាញ់ថ្នាំ។",
        products: "RHINO-AZOX TOP + RHINO POTASH 15-5-25+TE"
      }
    ],
    en: [
      {
        step: "1",
        title: "Transplanting & Rooting (Days 1–14)",
        desc: "Accelerate root establishment and reduce transplant shock in seedlings.",
        products: "RHINO HUMIC AMINO PRO (drench) + RHINO NPK 16-16-8+TE"
      },
      {
        step: "2",
        title: "Rapid Vegetative Growth (Days 15–30)",
        desc: "Support lush foliage and stop caterpillars, aphids, and whiteflies early.",
        products: "RHINO UREA 46-0-0 + RHINO-CYPER 25EC / RHINO-ABA"
      },
      {
        step: "3",
        title: "Fruiting & Harvest Window",
        desc: "Maintain clean, disease-free produce while strictly following pre-harvest intervals.",
        products: "RHINO-AZOX TOP + RHINO POTASH 15-5-25+TE"
      }
    ]
  }
};

const I18N = {
  km: {
    topbar_location: "ភ្នំពេញ និងបណ្តាខេត្តទូទាំងប្រទេសកម្ពុជា",
    topbar_quality: "ស្តង់ដារគុណភាពកសិកម្មទំនើប · ទំនុកចិត្តកសិករ",
    brand_name: "រីណូម៉ាស្ទ័រ",
    nav_home: "ទំព័រដើម",
    nav_categories: "ប្រភេទផលិតផល",
    nav_catalog: "បញ្ជីជី និងថ្នាំ",
    nav_guide: "ការណែនាំបច្ចេកទេស",
    nav_about: "អំពីក្រុមហ៊ុន",
    nav_contact: "ទំនាក់ទំនង",
    nav_cta: "ទាក់ទងទិញដុំ/រាយ",
    hero_badge: "ក្រុមហ៊ុន រីណូម៉ាស្ទ័រ · RHINO MASTER COMPANY",
    hero_title: "ដំណោះស្រាយជី និងថ្នាំកសិកម្មកម្រិតខ្ពស់ សម្រាប់ទិន្នផលដំណាំខ្ពស់បំផុត",
    hero_desc: "យើងខ្ញុំផ្គត់ផ្គង់ជីគ្រាប់ NPK ជីទឹកបំប៉នស្លឹក និងថ្នាំការពារដំណាំស្តង់ដារអន្តរជាតិ ជួយឱ្យដំណាំស្រូវ ដំណាំហូបផ្លែ និងបន្លែលូតលាស់រឹងមាំ ទប់ទល់ជំងឺ និងទទួលបានផលចំណេញខ្ពស់។",
    hero_btn_products: "មើលផលិតផលទាំងអស់",
    hero_btn_guide: "កម្មវិធីថែទាំដំណាំ",
    stat_1: "រូបមន្តស្តង់ដារគុណភាពពិត",
    stat_2: "ប្រភេទជី និងថ្នាំកសិកម្ម",
    stat_3: "ខេត្ត-រាជធានីទូទាំងកម្ពុជា",
    stat_4: "ប្រឹក្សាបច្ចេកទេសកសិកម្ម",
    cat_kicker: "ក្រុមផលិតផលស្នូល",
    cat_title: "ផលិតផលជី និងថ្នាំការពារដំណាំគ្រប់ដំណាក់កាល",
    cat_subtitle: "ជ្រើសរើសប្រភេទផលិតផលតាមតម្រូវការដំណាំរបស់លោកអ្នក ដើម្បីទទួលបានទិន្នផលខ្ពស់ និងកាត់បន្ថយថ្លៃដើម។",
    spot_fert_tag: "អាហារូបត្ថម្ភដំណាំ",
    spot_fert_title: "ជីកសិកម្ម និងជីបំប៉នស្លឹក",
    spot_fert_desc: "ជីគ្រាប់ NPK រូបមន្តពិសេស ជីសរីរាង្គ Humic និងជីទឹកបំប៉នឬស ជួយបែកគុម្ពលឿន ចេញផ្កាច្រើន និងគ្រាប់ធំទម្ងន់ល្អ។",
    spot_fert_btn: "មើលក្រុមជីកសិកម្ម",
    spot_pest_tag: "ការពារដំណាំ",
    spot_pest_title: "ថ្នាំសម្លាប់សត្វល្អិត ផ្សិត និងស្មៅ",
    spot_pest_desc: "ថ្នាំការពារ និងកំចាត់សត្វល្អិតបំផ្លាញ ជំងឺផ្សិត និងស្មៅចង្រៃយ៉ាងមានប្រសិទ្ធភាពខ្ពស់ មិនប៉ះពាល់ដល់ការលូតលាស់ដំណាំ។",
    spot_pest_btn: "មើលក្រុមថ្នាំកសិកម្ម",
    catalog_kicker: "បញ្ជីផលិតផលផ្លូវការ",
    catalog_title: "ផលិតផល រីណូម៉ាស្ទ័រ (RHINO MASTER)",
    catalog_subtitle: "ចុចលើផលិតផលនីមួយៗ ដើម្បីមើលសមាសធាតុផ្សំ កម្រិតប្រើប្រាស់ និងការណែនាំបច្ចេកទេសលម្អិត។",
    filter_all: "ទាំងអស់",
    filter_granular: "ជីគ្រាប់ NPK",
    filter_foliar: "ជីទឹក/បំប៉ន",
    filter_insecticide: "ថ្នាំសត្វល្អិត",
    filter_fungicide: "ថ្នាំជំងឺផ្សិត",
    filter_herbicide: "ថ្នាំស្មៅ",
    search_placeholder: "ស្វែងរកឈ្មោះផលិតផល ឬដំណាំ...",
    guide_kicker: "បច្ចេកទេសកសិកម្ម",
    guide_title: "កម្មវិធីប្រើប្រាស់ជី និងថ្នាំតាមដំណាក់កាលដំណាំ",
    guide_subtitle: "ជ្រើសរើសប្រភេទដំណាំខាងក្រោម ដើម្បីមើលតារាងណែនាំប្រើប្រាស់ផលិតផល រីណូម៉ាស្ទ័រ ឱ្យចំគោលដៅ។",
    crop_rice: "🌾 ដំណាំស្រូវ",
    crop_fruit: "🥭 ដំណាំហូបផ្លែ (ទុរេន / ស្វាយ)",
    crop_veg: "🥬 ដំណាំបន្លែ និងពោត",
    about_kicker: "អំពីក្រុមហ៊ុន",
    about_title: "ក្រុមហ៊ុន រីណូម៉ាស្ទ័រ (RHINO MASTER COMPANY)",
    about_desc: "ក្រុមហ៊ុន រីណូម៉ាស្ទ័រ ប្តេជ្ញាផ្តល់ជូនកសិករ និងដៃគូចែកចាយនៅកម្ពុជានូវផលិតផលជី និងថ្នាំកសិកម្មដែលមានប្រសិទ្ធភាពពិតប្រាកដ ស្របតាមលក្ខខណ្ឌដី និងអាកាសធាតុក្នុងតំបន់។",
    feat_1_title: "គុណភាពជាចម្បង",
    feat_1_desc: "គ្រប់ផលិតផលឆ្លងកាត់ការត្រួតពិនិត្យសារធាតុសកម្មត្រឹមត្រូវតាមស្តង់ដារ។",
    feat_2_title: "ប្រសិទ្ធភាពឆាប់រហ័ស",
    feat_2_desc: "រូបមន្តងាយស្រូបយក ជួយដំណាំរឹងមាំ ទប់ទល់អាកាសធាតុប្រែប្រួល។",
    feat_3_title: "អ្នកជំនាញកសិកម្ម",
    feat_3_desc: "មានក្រុមការងារបច្ចេកទេសចុះពិនិត្យ និងប្រឹក្សាផ្ទាល់ដល់ចម្ការ។",
    feat_4_title: "បណ្តាញចែកចាយទូទាំងប្រទេស",
    feat_4_desc: "ស្វាគមន៍ដៃគូដេប៉ូលក់បន្ត និងកសិដ្ឋានធំៗនៅគ្រប់ខេត្តក្រុង។",
    panel_title: "បេសកកម្ម រីណូម៉ាស្ទ័រ",
    panel_desc: "កម្លាំងខ្លាំងដូចរមាស — ផ្តល់ភាពរឹងមាំដល់ដំណាំ និងប្រាក់ចំណូលប្រកបដោយចីរភាពជូនកសិករកម្ពុជា។",
    promise_1: "ធានាគុណភាពសារធាតុផ្សំពេញលេញ ១០០%",
    promise_2: "តម្លៃសមរម្យសម្រាប់កសិករ និងដេប៉ូចែកចាយ",
    promise_3: "ដឹកជញ្ជូនរហ័សទាន់ពេលវេលាដល់ទីតាំង",
    promise_4: "មានការបណ្តុះបណ្តាលបច្ចេកទេសប្រើប្រាស់ត្រឹមត្រូវ",
    contact_kicker: "ទំនាក់ទំនង",
    contact_title: "ទាក់ទងក្រុមហ៊ុន រីណូម៉ាស្ទ័រ",
    contact_subtitle: "សួរព័ត៌មានផលិតផល បញ្ជាទិញដុំ-រាយ ឬចុះឈ្មោះធ្វើជាដៃគូចែកចាយតាមខេត្ត។",
    info_company_lbl: "ឈ្មោះក្រុមហ៊ុន",
    info_web_lbl: "គេហទំព័រផ្លូវការ",
    info_email_lbl: "អ៊ីមែលទំនាក់ទំនង",
    info_addr_lbl: "ទីតាំងការិយាល័យ",
    info_addr_val: "រាជធានីភ្នំពេញ ព្រះរាជាណាចក្រកម្ពុជា",
    info_hours_lbl: "ម៉ោងធ្វើការ",
    info_hours_val: "ចន្ទ – សៅរ៍ : 08:00 ព្រឹក – 05:30 ល្ងាច",
    form_name: "ឈ្មោះរបស់អ្នក *",
    form_phone: "លេខទូរស័ព្ទ / Telegram *",
    form_province: "ខេត្ត / រាជធានី",
    form_product: "ផលិតផលដែលចាប់អារម្មណ៍",
    opt_general: "សាកសួរទូទៅ / ដេប៉ូចែកចាយ",
    form_message: "សារបន្ថែម / ប្រភេទដំណាំ",
    form_submit: "ផ្ញើសំណើសុំព័ត៌មាន",
    footer_about: "ដៃគូកសិកម្មដ៏គួរឱ្យទុកចិត្តរបស់កសិករកម្ពុជា។ ផ្គត់ផ្គង់ជី និងថ្នាំកសិកម្មគុណភាពខ្ពស់សម្រាប់ទិន្នផលប្រសើរឡើង។",
    footer_nav: "តំណភ្ជាប់រហ័ស",
    footer_products: "ក្រុមផលិតផល",
    footer_domain: "គេហទំព័រ និងទំនាក់ទំនង",
    footer_tagline: "កម្លាំងកសិកម្មខ្មែរ · ទិន្នផលប្រកបដោយនិរន្តរភាព",
    btn_details: "មើលលម្អិត / របៀបប្រើ",
    badge_fert: "ជីកសិកម្ម",
    badge_pest: "ថ្នាំការពារដំណាំ",
    empty_msg: "មិនមានផលិតផលត្រូវនឹងការស្វែងរករបស់អ្នកទេ។",
    modal_active: "សារធាតុផ្សំ",
    modal_size: "ទំហំវេចខ្ចប់",
    modal_crops: "ដំណាំសមស្រប",
    modal_dosage: "កម្រិត និងរបៀបប្រើប្រាស់",
    modal_safety: "ការណែនាំសុវត្ថិភាព និងរក្សាទុក",
    modal_quote: "ស្នើសុំតម្លៃ / បញ្ជាទិញផលិតផលនេះ",
    form_success: "សូមអរគុណ! សំណើរបស់លោកអ្នកត្រូវបានកត់ត្រា។ ក្រុមការងារ រីណូម៉ាស្ទ័រ នឹងទាក់ទងទៅលោកអ្នកវិញក្នុងពេលឆាប់ៗ ឬផ្ញើអ៊ីមែលមក info@rhinomaster.net។"
  },
  en: {
    topbar_location: "Phnom Penh & Nationwide Distribution Across Cambodia",
    topbar_quality: "Modern Agricultural Standards · Trusted by Farmers",
    brand_name: "RHINO MASTER",
    nav_home: "Home",
    nav_categories: "Categories",
    nav_catalog: "Products",
    nav_guide: "Crop Guide",
    nav_about: "About Us",
    nav_contact: "Contact",
    nav_cta: "Order / Dealer Inquiry",
    hero_badge: "RHINO MASTER COMPANY · AGROCHEMICAL & FERTILIZER",
    hero_title: "High-Performance Fertilizers & Crop Protection for Maximum Harvest Yield",
    hero_desc: "We supply precision NPK granular fertilizers, bio-stimulant foliar nutrition, and effective crop protection solutions tailored for Cambodian rice, orchards, and vegetable farms.",
    hero_btn_products: "Explore All Products",
    hero_btn_guide: "Crop Care Schedule",
    stat_1: "Verified Active Formulas",
    stat_2: "Fertilizer & Agrochemical Lines",
    stat_3: "Provinces Covered in Cambodia",
    stat_4: "Agronomy Advisory Support",
    cat_kicker: "Core Product Lines",
    cat_title: "Complete Plant Nutrition & Crop Protection",
    cat_subtitle: "Choose targeted solutions for every stage of crop development to maximize profitability and resilience.",
    spot_fert_tag: "Plant Nutrition",
    spot_fert_title: "Granular NPK & Foliar Fertilizers",
    spot_fert_desc: "High-solubility NPK blends, Potassium finishers, and Humic-Amino bio-stimulants for strong roots, heavy panicles, and sweet fruits.",
    spot_fert_btn: "Browse Fertilizers",
    spot_pest_tag: "Crop Protection",
    spot_pest_title: "Insecticides, Fungicides & Herbicides",
    spot_pest_desc: "Reliable protection against destructive insects, fungal diseases, and competitive weeds while keeping your crops thriving.",
    spot_pest_btn: "Browse Agrochemicals",
    catalog_kicker: "Official Catalog",
    catalog_title: "RHINO MASTER Product Lineup",
    catalog_subtitle: "Select any product to view guaranteed nutrient analysis, active ingredients, mixing rates, and safety notes.",
    filter_all: "All Products",
    filter_granular: "Granular NPK",
    filter_foliar: "Foliar / Liquid",
    filter_insecticide: "Insecticides",
    filter_fungicide: "Fungicides",
    filter_herbicide: "Herbicides",
    search_placeholder: "Search product, formula, or crop...",
    guide_kicker: "Agronomy Guide",
    guide_title: "Stage-by-Stage Crop Management Program",
    guide_subtitle: "Select a crop below to view recommended RHINO MASTER fertilization and protection schedules.",
    crop_rice: "🌾 Rice (Paddy)",
    crop_fruit: "🥭 Fruit Orchards (Durian / Mango)",
    crop_veg: "🥬 Vegetables & Corn",
    about_kicker: "About Us",
    about_title: "RHINO MASTER COMPANY",
    about_desc: "RHINO MASTER COMPANY is dedicated to empowering Cambodian farmers and agricultural dealers with dependable, lab-verified fertilizers and crop protection formulations adapted to local soils and climate.",
    feat_1_title: "Verified Quality",
    feat_1_desc: "Every batch is inspected to guarantee exact nutrient percentages and active ingredients.",
    feat_2_title: "Fast Crop Response",
    feat_2_desc: "Balanced formulations for rapid absorption and stronger stress tolerance.",
    feat_3_title: "Field Agronomists",
    feat_3_desc: "Practical on-farm consultation to diagnose pests, soil nutrition, and yield goals.",
    feat_4_title: "Nationwide Dealers",
    feat_4_desc: "Partnering with provincial agro-dealers, cooperatives, and commercial estates.",
    panel_title: "The RHINO MASTER Promise",
    panel_desc: "Unmatched strength like a rhino — protecting crop health and growing sustainable farm profits across Cambodia.",
    promise_1: "100% authentic guaranteed active ingredients",
    promise_2: "Competitive wholesale & farmer-friendly pricing",
    promise_3: "Reliable nationwide provincial delivery",
    promise_4: "Clear bilingual usage & safety training",
    contact_kicker: "Get in Touch",
    contact_title: "Contact RHINO MASTER COMPANY",
    contact_subtitle: "Request wholesale quotes, bulk farm supply, or become an authorized provincial dealer.",
    info_company_lbl: "Company Name",
    info_web_lbl: "Official Website",
    info_email_lbl: "Contact Email",
    info_addr_lbl: "Headquarters",
    info_addr_val: "Phnom Penh, Kingdom of Cambodia",
    info_hours_lbl: "Business Hours",
    info_hours_val: "Mon – Sat : 08:00 AM – 05:30 PM",
    form_name: "Your Name *",
    form_phone: "Phone / Telegram *",
    form_province: "Province / City",
    form_product: "Product of Interest",
    opt_general: "General / Dealer Partnership Inquiry",
    form_message: "Message / Crop Details",
    form_submit: "Send Inquiry",
    footer_about: "Your trusted agricultural partner in Cambodia. Supplying high-grade fertilizers and crop protection products for higher yields.",
    footer_nav: "Quick Links",
    footer_products: "Product Categories",
    footer_domain: "Website & Contact",
    footer_tagline: "Empowering Cambodian Agriculture · Sustainable Yields",
    btn_details: "View Details & Usage",
    badge_fert: "Fertilizer",
    badge_pest: "Crop Protection",
    empty_msg: "No products match your current filter or search.",
    modal_active: "Active Ingredient / Analysis",
    modal_size: "Pack Size",
    modal_crops: "Target Crops",
    modal_dosage: "Recommended Dosage & Application",
    modal_safety: "Safety & Storage Guidelines",
    modal_quote: "Request Quote / Order This Product",
    form_success: "Thank you! Your inquiry has been recorded. Our RHINO MASTER team will reach out shortly, or email us directly at info@rhinomaster.net."
  }
};

let currentLang = "km";
let currentFilter = "all";
let currentCrop = "rice";

const productsGrid = document.getElementById("productsGrid");
const productSearch = document.getElementById("productSearch");
const filterTabs = document.getElementById("filterTabs");
const guideTabs = document.getElementById("guideTabs");
const guideTimeline = document.getElementById("guideTimeline");
const modal = document.getElementById("productModal");
const modalBody = document.getElementById("modalBody");
const modalTitle = document.getElementById("modalTitle");
const modalCategoryTag = document.getElementById("modalCategoryTag");

function applyTranslations() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  renderProducts();
  renderGuide();
}

function matchesFilter(product) {
  if (currentFilter === "all") return true;
  if (currentFilter === "fertilizer") return product.type === "fertilizer";
  if (currentFilter === "pesticide") return product.type === "pesticide";
  return product.category === currentFilter;
}

function renderProducts() {
  const query = (productSearch.value || "").trim().toLowerCase();
  const dict = I18N[currentLang];

  const filtered = PRODUCTS.filter((p) => {
    if (!matchesFilter(p)) return false;
    if (!query) return true;
    const searchable = [
      p.name.km,
      p.name.en,
      p.formula,
      p.desc.km,
      p.desc.en,
      ...p.crops.km,
      ...p.crops.en
    ]
      .join(" ")
      .toLowerCase();
    return searchable.includes(query);
  });

  if (filtered.length === 0) {
    productsGrid.innerHTML = `<div class="empty-state">${dict.empty_msg}</div>`;
    return;
  }

  productsGrid.innerHTML = filtered
    .map((p) => {
      const badgeLabel = p.type === "fertilizer" ? dict.badge_fert : dict.badge_pest;
      const badgeClass = p.type === "fertilizer" ? "" : "pesticide";
      const cropsHtml = p.crops[currentLang]
        .map((c) => `<span class="crop-chip">${c}</span>`)
        .join("");

      return `
        <article class="product-card">
          <div class="product-visual">
            <img src="${p.image}" alt="${p.name[currentLang]}" loading="lazy" />
            <span class="product-badge ${badgeClass}">${badgeLabel}</span>
            <span class="product-size">${p.size}</span>
          </div>
          <div class="product-body">
            <div class="product-formula">${p.formula}</div>
            <h3 class="product-title">${p.name[currentLang]}</h3>
            <p class="product-desc">${p.desc[currentLang]}</p>
            <div class="product-crops">${cropsHtml}</div>
            <div class="product-actions">
              <button type="button" class="btn btn-outline" onclick="openProductModal('${p.id}')">
                ${dict.btn_details}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderGuide() {
  const stages = GUIDE_DATA[currentCrop][currentLang];
  guideTimeline.innerHTML = stages
    .map(
      (s) => `
      <div class="stage-card">
        <div class="stage-num">${s.step}</div>
        <h4>${s.title}</h4>
        <p>${s.desc}</p>
        <div class="stage-products">${s.products}</div>
      </div>
    `
    )
    .join("");
}

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  const dict = I18N[currentLang];

  modalCategoryTag.textContent = p.type === "fertilizer" ? dict.badge_fert : dict.badge_pest;
  modalTitle.textContent = p.name[currentLang];

  modalBody.innerHTML = `
    <p style="margin: 0 0 14px; color: var(--text-secondary);">${p.desc[currentLang]}</p>
    <div class="modal-spec-grid">
      <div class="spec-box">
        <div class="spec-label">${dict.modal_active}</div>
        <div class="spec-val">${p.activeIngredient[currentLang]}</div>
      </div>
      <div class="spec-box">
        <div class="spec-label">${dict.modal_size}</div>
        <div class="spec-val">${p.size} (${p.formula})</div>
      </div>
      <div class="spec-box" style="grid-column: 1 / -1;">
        <div class="spec-label">${dict.modal_crops}</div>
        <div class="spec-val">${p.crops[currentLang].join(" · ")}</div>
      </div>
    </div>
    <div class="modal-usage">
      <h4>${dict.modal_dosage}</h4>
      <p>${p.dosage[currentLang]}</p>
    </div>
    <div class="spec-box" style="margin-bottom: 20px;">
      <div class="spec-label">${dict.modal_safety}</div>
      <div class="spec-val" style="font-weight: 500; font-size: 0.9rem;">${p.precautions[currentLang]}</div>
    </div>
    <button type="button" class="btn btn-primary" style="width: 100%;" onclick="selectProductForInquiry('${p.name.en}')">
      ${dict.modal_quote}
    </button>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeProductModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function selectProductForInquiry(productName) {
  closeProductModal();
  const select = document.getElementById("productInterest");
  const match = Array.from(select.options).find((opt) =>
    opt.value.toLowerCase().includes(productName.split(" ")[1]?.toLowerCase() || productName.toLowerCase())
  );
  if (match) select.value = match.value;
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

window.jumpToCategory = function (cat) {
  currentFilter = cat;
  document.querySelectorAll(".filter-tab").forEach((btn) => {
    const isMatch = btn.dataset.filter === cat;
    btn.classList.toggle("active", isMatch);
  });
  renderProducts();
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
};

window.openProductModal = openProductModal;
window.selectProductForInquiry = selectProductForInquiry;

// Event Listeners
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentLang = btn.dataset.lang;
    applyTranslations();
  });
});

filterTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-tab");
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  filterTabs.querySelectorAll(".filter-tab").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts();
});

productSearch.addEventListener("input", renderProducts);

guideTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".guide-tab");
  if (!btn) return;
  currentCrop = btn.dataset.crop;
  guideTabs.querySelectorAll(".guide-tab").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderGuide();
});

document.getElementById("modalClose").addEventListener("click", closeProductModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProductModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeProductModal();
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");
mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("mobile-open");
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("mobile-open"));
});

// Sticky navbar shadow
window.addEventListener("scroll", () => {
  document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 12);
});

// Inquiry Form Submission (static site friendly)
document.getElementById("inquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const statusEl = document.getElementById("formStatus");
  statusEl.textContent = I18N[currentLang].form_success;
  statusEl.classList.add("visible");
  e.target.reset();
});

// Initialize
applyTranslations();
