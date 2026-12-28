export type ProductCategory = "medicinal" | "food";

export type MedicinalSubCategory =
  | "raw-herbs"
  | "roots-bark"
  | "seeds-fruits"
  | "resins-powders";

export type FoodSubCategory =
  | "millets-grains"
  | "pulses-legumes"
  | "fruits-nuts"
  | "leafy-greens"
  | "tubers-wild-foods";

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameRomanized: string;
  nameEnglish: string;
  botanicalName: string;
  category: ProductCategory;
  subCategory: MedicinalSubCategory | FoodSubCategory;
  shortDescription: string;
  uses: string;
  packSize: string;
  priceINR: number;
  priceUSD: number;
  imageUrl: string;
  inStock: boolean;
  featured?: boolean;
  safetyNote?: string;
  origin: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
}

type RawRow = [
  id: string,
  slug: string,
  nameRomanized: string,
  nameEnglish: string,
  botanicalName: string,
  category: ProductCategory,
  subCategory: MedicinalSubCategory | FoodSubCategory,
  uses: string,
  priceINR: number,
  priceUSD: number,
  packSize: string,
  safetyNote?: string
];

function toProduct(r: RawRow): Product {
  const [
    id,
    slug,
    nameRomanized,
    nameEnglish,
    botanicalName,
    category,
    subCategory,
    uses,
    priceINR,
    priceUSD,
    packSize,
    safetyNote,
  ] = r;

  const displayName = `${nameRomanized} (${nameEnglish})`;
  const origin =
    category === "medicinal"
      ? "Bhadrachalam Forest, Telangana, India"
      : "Godavari Valley & Bhadrachalam Tribal Belt, Telangana, India";

  return {
    id,
    slug,
    name: displayName,
    nameRomanized,
    nameEnglish,
    botanicalName,
    category,
    subCategory,
    shortDescription: `${nameEnglish} (${botanicalName}) sourced from ${origin}. ${uses}.`,
    uses,
    packSize,
    priceINR,
    priceUSD,
    imageUrl: `/images/products/${slug}.webp`,
    inStock: true,
    featured: ["MED-001", "MED-002", "MED-010", "FOOD-004", "FOOD-037", "FOOD-099"].includes(id),
    origin,
    ...(safetyNote ? { safetyNote } : {}),
    seo: {
      metaTitle: `${nameRomanized} - ${nameEnglish} | VAAAV Natural FPCL`,
      metaDescription: `Buy authentic ${nameRomanized} (${botanicalName}) from VAAAV Natural FPCL, Bhadrachalam. ${uses}. Available for online inquiry or India visit.`,
    },
  };
}

const rawProducts: RawRow[] = [
  // ===== 100 MEDICINAL FOREST PRODUCTS (MED-001 to MED-100) =====
  ["MED-001", "nelavemu", "Nelavemu", "Kalmegh (Green Chiretta)", "Andrographis paniculata", "medicinal", "raw-herbs", "Traditional fever & liver wellness", 220, 3, "250g"],
  ["MED-002", "aswagandha", "Aswagandha", "Indian Ginseng (Ashwagandha)", "Withania somnifera", "medicinal", "roots-bark", "Strength & body ache support", 320, 4, "250g"],
  ["MED-003", "thippateega", "Thippateega", "Heart-leaved Moonseed (Giloy)", "Tinospora cordifolia", "medicinal", "raw-herbs", "Immunity & fever support", 240, 3, "250g"],
  ["MED-004", "nallamaddi", "Nallamaddi", "Indian Laurel (Black Maddi)", "Terminalia elliptica", "medicinal", "roots-bark", "Traditional bark preparation", 260, 4, "250g"],
  ["MED-005", "tella-maddi", "Tella Maddi (Arjunachhal)", "Arjuna Tree Bark", "Terminalia arjuna", "medicinal", "roots-bark", "Traditional heart wellness bark", 250, 3, "250g"],
  ["MED-006", "maredu", "Maredu", "Bael (Wood Apple)", "Aegle marmelos", "medicinal", "seeds-fruits", "Digestive & metabolic wellness", 230, 3, "250g"],
  ["MED-007", "vepa", "Vepa", "Neem", "Azadirachta indica", "medicinal", "raw-herbs", "Skin & blood cleansing support", 180, 3, "250g"],
  ["MED-008", "karakkaya", "Karakkaya", "Chebulic Myrobalan (Haritaki)", "Terminalia chebula", "medicinal", "seeds-fruits", "Triphala ingredient; cough & digestion", 200, 3, "250g"],
  ["MED-009", "thaanikaya", "Thaanikaya", "Belleric Myrobalan (Bibhitaki)", "Terminalia bellirica", "medicinal", "seeds-fruits", "Triphala ingredient; fever & cough", 190, 3, "250g"],
  ["MED-010", "usiri", "Usiri", "Indian Gooseberry (Amla)", "Phyllanthus emblica", "medicinal", "seeds-fruits", "Vitamin C; hair & eye wellness", 220, 3, "250g"],
  ["MED-011", "moduga", "Moduga", "Flame of the Forest (Palash)", "Butea monosperma", "medicinal", "raw-herbs", "Traditional skin & piles support", 260, 4, "250g"],
  ["MED-012", "nallajeeidi", "Nallajeeidi", "Marking Nut", "Semecarpus anacardium", "medicinal", "seeds-fruits", "Traditional purified formulation use", 380, 5, "250g", "Restricted: Purified practitioner use only."],
  ["MED-013", "palleru", "Palleru", "Puncture Vine (Gokshura)", "Tribulus terrestris", "medicinal", "seeds-fruits", "Urinary & kidney wellness", 270, 4, "250g"],
  ["MED-014", "uttareni", "Uttareni", "Prickly Chaff Flower (Apamarga)", "Achyranthes aspera", "medicinal", "raw-herbs", "Traditional dental & topical support", 210, 3, "250g"],
  ["MED-015", "saraswati-aku", "Saraswati aku (Brahmi)", "Indian Pennywort / Gotu Kola", "Centella asiatica", "medicinal", "raw-herbs", "Memory & cognitive wellness", 290, 4, "250g"],
  ["MED-016", "adavi-ulli", "Adavi ulli", "Indian Squill (Wild Onion)", "Drimia indica", "medicinal", "roots-bark", "Traditional topical & restricted use", 310, 4, "250g"],
  ["MED-017", "adavi-pasupu", "Adavi pasupu", "Wild Turmeric", "Curcuma aromatica", "medicinal", "roots-bark", "Skin care & external wound support", 340, 5, "250g"],
  ["MED-018", "adavi-jeelakarra", "Adavi jeelakarra", "Purple Fleabane (Kalijiri)", "Baccharoides anthelmintica", "medicinal", "seeds-fruits", "Digestive & traditional cleansing", 350, 5, "250g"],
  ["MED-019", "adavi-thulasi", "Adavi thulasi", "Wild/Hoary Basil", "Ocimum americanum", "medicinal", "raw-herbs", "Fever, cough & cold support", 210, 3, "250g"],
  ["MED-020", "garuchettu-vacha", "Garuchettu (Vacha)", "Sweet Flag", "Acorus calamus", "medicinal", "roots-bark", "Speech & throat traditional support", 280, 4, "250g"],
  ["MED-021", "nalleru", "Nalleru", "Veldt Grape (Hadjod)", "Cissus quadrangularis", "medicinal", "raw-herbs", "Traditional bone wellness support", 240, 3, "250g"],
  ["MED-022", "mushidi", "Mushidi", "Strychnine Tree (Nux Vomica)", "Strychnos nux-vomica", "medicinal", "seeds-fruits", "Traditional restricted classical preparations", 450, 6, "250g", "Restricted toxic botanical: Industrial/practitioner use only."],
  ["MED-023", "rela", "Rela", "Golden Shower Tree (Amaltas)", "Cassia fistula", "medicinal", "seeds-fruits", "Traditional mild laxative & fever support", 230, 3, "250g"],
  ["MED-024", "jammichettu-shami", "Jammichettu (Shami)", "Prosopis / Khejri Tree", "Prosopis cineraria", "medicinal", "roots-bark", "Traditional Vata & Pitta balance", 250, 3, "250g"],
  ["MED-025", "guggilam", "Guggilam", "Indian Bdellium (Guggul)", "Commiphora wightii", "medicinal", "resins-powders", "Joint & weight wellness resin", 550, 7, "250g"],
  ["MED-026", "dirisena", "Dirisena", "Siris Tree (Shirish)", "Albizia lebbeck", "medicinal", "roots-bark", "Traditional skin & cleansing bark", 240, 3, "250g"],
  ["MED-027", "kanuga", "Kanuga", "Indian Beech (Karanja)", "Pongamia pinnata", "medicinal", "seeds-fruits", "External skin & joint oil support", 220, 3, "250g"],
  ["MED-028", "thumma", "Thumma", "Gum Arabic Tree (Babul)", "Vachellia nilotica", "medicinal", "roots-bark", "Dental care & bark support", 210, 3, "250g"],
  ["MED-029", "ravi", "Ravi", "Sacred Fig (Peepal)", "Ficus religiosa", "medicinal", "roots-bark", "Traditional skin & metabolic support", 230, 3, "250g"],
  ["MED-030", "marri", "Marri", "Banyan Tree", "Ficus benghalensis", "medicinal", "roots-bark", "Vitality & dental support", 240, 3, "250g"],
  ["MED-031", "medi", "Medi", "Cluster Fig (Udumbara)", "Ficus racemosa", "medicinal", "roots-bark", "Traditional digestive & cooling bark", 240, 3, "250g"],
  ["MED-032", "juvi", "Juvi", "White Fig (Plaksha)", "Ficus virens", "medicinal", "roots-bark", "Traditional wound & fever bark", 230, 3, "250g"],
  ["MED-033", "shatavari", "Shatavari", "Wild Asparagus", "Asparagus racemosus", "medicinal", "roots-bark", "Women's wellness & vitality root", 420, 6, "250g"],
  ["MED-034", "ponnaganti", "Ponnaganti", "Dwarf Copperleaf", "Alternanthera sessilis", "medicinal", "raw-herbs", "Eye wellness & cooling green", 190, 3, "250g"],
  ["MED-035", "guntagalagara", "Guntagalagara", "False Daisy (Bhringraj)", "Eclipta prostrata", "medicinal", "raw-herbs", "Hair & liver wellness", 250, 3, "250g"],
  ["MED-036", "vavila", "Vavila", "Chaste Tree (Nirgundi)", "Vitex negundo", "medicinal", "raw-herbs", "Joint & Vata traditional support", 220, 3, "250g"],
  ["MED-037", "jilledu", "Jilledu", "Crown Flower (Calotropis)", "Calotropis gigantea", "medicinal", "raw-herbs", "External traditional preparations", 210, 3, "250g", "Restricted: External/practitioner use only."],
  ["MED-038", "poddutirugudu-adavi", "Poddutirugudu (Adavi)", "Wild Sunflower / Regional sp.", "Helianthus spp.", "medicinal", "raw-herbs", "Traditional skin support", 220, 3, "250g"],
  ["MED-039", "nallavusiri", "Nallavusiri", "Black Gooseberry / Phyllanthus sp.", "Phyllanthus reticulatus", "medicinal", "raw-herbs", "Traditional liver wellness", 240, 3, "250g"],
  ["MED-040", "nelathangedu", "Nelathangedu", "Indian Senna", "Senna alexandrina", "medicinal", "raw-herbs", "Traditional digestive/laxative leaf", 210, 3, "250g"],
  ["MED-041", "thangedu", "Thangedu", "Tanner's Cassia (Avaram)", "Senna auriculata", "medicinal", "raw-herbs", "Metabolic & dental wellness", 230, 3, "250g"],
  ["MED-042", "gummadi-adavi", "Gummadi (Adavi)", "Wild Gourd / Cucurbit", "Cucurbita / Citrullus spp.", "medicinal", "seeds-fruits", "Traditional urinary wellness", 250, 3, "250g"],
  ["MED-043", "chinta", "Chinta", "Tamarind", "Tamarindus indica", "medicinal", "seeds-fruits", "Traditional joint & culinary use", 180, 3, "250g"],
  ["MED-044", "neredu", "Neredu", "Black Plum (Jamun)", "Syzygium cumini", "medicinal", "seeds-fruits", "Traditional metabolic & sugar wellness", 260, 4, "250g"],
  ["MED-045", "velaga", "Velaga", "Wood Apple (Kapitha)", "Limonia acidissima", "medicinal", "seeds-fruits", "Digestive fruit", 220, 3, "250g"],
  ["MED-046", "kunkudu", "Kunkudu", "Soapnut (Reetha)", "Sapindus mukorossi", "medicinal", "seeds-fruits", "Natural hair & cleansing nut", 240, 3, "250g"],
  ["MED-047", "boorugu", "Boorugu", "Red Silk Cotton Tree (Shalmali)", "Bombax ceiba", "medicinal", "resins-powders", "Vitality & wound support gum", 340, 5, "250g"],
  ["MED-048", "chandra-khadira", "Chandra (Khadira)", "Black Catechu", "Senegalia catechu", "medicinal", "roots-bark", "Skin & dental wellness heartwood", 360, 5, "250g"],
  ["MED-049", "pala-chettu", "Pala chettu", "Khirni / Indian Milk Tree", "Manilkara hexandra", "medicinal", "roots-bark", "Traditional digestive bark", 250, 3, "250g"],
  ["MED-050", "ankudu", "Ankudu", "Kurchi (Conessi Tree)", "Holarrhena pubescens", "medicinal", "roots-bark", "Traditional digestive & cleansing bark", 290, 4, "250g"],
  ["MED-051", "nallamandu-adavi", "Nallamandu (Bhanga - adavi)", "Wild Regulated Herb", "Cannabis sativa (ref.)", "medicinal", "raw-herbs", "Regulated botanical reference", 0, 0, "Inquiry", "Restricted/Regulated: Check legal compliance before listing or selling."],
  ["MED-052", "pippallu-adavi", "Pippallu (Adavi)", "Indian Long Pepper", "Piper longum", "medicinal", "seeds-fruits", "Cough, cold & digestive spice", 480, 6, "250g"],
  ["MED-053", "sonti-adavi", "Sonti (Adavi)", "Wild Dry Ginger", "Zingiber officinale", "medicinal", "roots-bark", "Digestive wellness rhizome", 320, 4, "250g"],
  ["MED-054", "kalabanda", "Kalabanda", "Aloe Vera", "Aloe barbadensis miller", "medicinal", "raw-herbs", "Skin & cooling gel plant", 200, 3, "250g"],
  ["MED-055", "billa-ganneru", "Billa ganneru", "Madagascar Periwinkle", "Catharanthus roseus", "medicinal", "raw-herbs", "Traditional herbal botanical (wellness)", 260, 4, "250g"],
  ["MED-056", "nela-gummadi", "Nela gummadi", "Indian Kudzu (Vidari Kanda)", "Pueraria tuberosa", "medicinal", "roots-bark", "Strength & cooling tuber", 360, 5, "250g"],
  ["MED-057", "pathalagarudi", "Pathalagarudi", "Indian Snakeroot (Sarpagandha)", "Rauvolfia serpentina", "medicinal", "roots-bark", "Traditional restricted root", 650, 8, "250g", "Restricted: Qualified practitioner use only."],
  ["MED-058", "vishamushti", "Vishamushti", "Nux Vomica (regional synonym)", "Strychnos nux-vomica", "medicinal", "seeds-fruits", "Traditional external/classical use", 420, 6, "250g", "Restricted toxic botanical: External/practitioner use only."],
  ["MED-059", "nalla-jeelakarra", "Nalla jeelakarra", "Black Cumin (Nigella)", "Nigella sativa", "medicinal", "seeds-fruits", "Digestive & traditional wellness seed", 290, 4, "250g"],
  ["MED-060", "bavanchalu", "Bavanchalu", "Babchi (Psoralea)", "Cullen corylifolium", "medicinal", "seeds-fruits", "Traditional skin wellness seed", 310, 4, "250g"],
  ["MED-061", "tella-ganneru", "Tella ganneru", "White Oleander", "Nerium oleander", "medicinal", "raw-herbs", "Traditional external botanical use", 220, 3, "250g", "Restricted toxic botanical: External use only."],
  ["MED-062", "podapathri", "Podapathri", "Gymnema (Gurmar)", "Gymnema sylvestre", "medicinal", "raw-herbs", "Traditional metabolic wellness leaf", 280, 4, "250g"],
  ["MED-063", "sugandhapala", "Sugandhapala", "Indian Sarsaparilla", "Hemidesmus indicus", "medicinal", "roots-bark", "Cooling & blood cleansing root", 420, 6, "250g"],
  ["MED-064", "maruvamu", "Maruvamu", "Sweet Marjoram", "Origanum majorana", "medicinal", "raw-herbs", "Aromatic & soothing herb", 260, 4, "250g"],
  ["MED-065", "davanamu", "Davanamu", "Davana (Artemisia)", "Artemisia pallens", "medicinal", "raw-herbs", "Aromatic & traditional digestive herb", 280, 4, "250g"],
  ["MED-066", "vattiveru", "Vattiveru", "Vetiver (Khus Grass)", "Chrysopogon zizanioides", "medicinal", "roots-bark", "Cooling & aromatic root", 340, 5, "250g"],
  ["MED-067", "ganneru", "Ganneru", "Oleander", "Nerium oleander", "medicinal", "raw-herbs", "External traditional preparations", 210, 3, "250g", "Restricted toxic botanical: External use only."],
  ["MED-068", "karpooram-adavi", "Karpooram (Adavi)", "Wild Camphor", "Cinnamomum camphora", "medicinal", "resins-powders", "Aromatic & external balm support", 490, 6, "100g"],
  ["MED-069", "chinnapalleru", "Chinnapalleru", "Small Puncture Vine", "Tribulus terrestris", "medicinal", "seeds-fruits", "Traditional urinary wellness", 260, 4, "250g"],
  ["MED-070", "peddapalleru", "Peddapalleru", "Large Caltrops", "Pedalium murex", "medicinal", "seeds-fruits", "Vitality & urinary wellness", 320, 4, "250g"],
  ["MED-071", "atibala", "Atibala (Tutturubenda)", "Indian Mallow", "Abutilon indicum", "medicinal", "raw-herbs", "Strength & Vata wellness", 240, 3, "250g"],
  ["MED-072", "bala-chinnamuthi", "Bala (Chinnamuthi)", "Country Mallow", "Sida cordifolia", "medicinal", "roots-bark", "Traditional Vata wellness herb", 260, 4, "250g"],
  ["MED-073", "bhimseni-adavi", "Bhimseni (Adavi)", "Borneol Camphor (Bhimseni)", "Dryobalanops aromatica", "medicinal", "resins-powders", "Aromatic & soothing crystals", 620, 8, "100g"],
  ["MED-074", "adavi-donda", "Adavi donda", "Wild Ivy Gourd", "Coccinia grandis", "medicinal", "seeds-fruits", "Traditional metabolic & cough support", 220, 3, "250g"],
  ["MED-075", "adavi-kakara", "Adavi kakara", "Wild Bitter Gourd", "Momordica charantia", "medicinal", "seeds-fruits", "Traditional metabolic wellness", 260, 4, "250g"],
  ["MED-076", "adavi-beera", "Adavi beera", "Wild Ridge Gourd", "Luffa acutangula", "medicinal", "seeds-fruits", "Traditional skin & cleansing support", 240, 3, "250g"],
  ["MED-077", "adavi-chikkudu", "Adavi chikkudu", "Wild Lablab / Forest Bean", "Lablab purpureus", "medicinal", "raw-herbs", "Traditional external wound support", 220, 3, "250g"],
  ["MED-078", "adavi-aamudam", "Adavi aamudam", "Purging Nut (Jatropha)", "Jatropha curcas", "medicinal", "seeds-fruits", "External joint poultice use", 210, 3, "250g", "Restricted: External joint poultice use only."],
  ["MED-079", "chitti-eetha", "Chitti eetha", "Dwarf Date Palm", "Phoenix acaulis", "medicinal", "seeds-fruits", "Energy & digestive fruit/root", 240, 3, "250g"],
  ["MED-080", "pedda-eetha", "Pedda eetha", "Wild Date Palm", "Phoenix sylvestris", "medicinal", "seeds-fruits", "Natural energy & stamina palm", 250, 3, "250g"],
  ["MED-081", "karu-pasupu", "Karu pasupu", "Black/Wild Turmeric", "Curcuma caesia", "medicinal", "roots-bark", "Traditional external skin support", 420, 6, "250g"],
  ["MED-082", "visha-boddi", "Visha boddi", "Velvet Leaf (Patha)", "Cissampelos pareira", "medicinal", "roots-bark", "Traditional herbal cleansing root", 290, 4, "250g"],
  ["MED-083", "thellajilledu", "Thellajilledu", "White Crown Flower", "Calotropis gigantea (white)", "medicinal", "raw-herbs", "External traditional preparations", 260, 4, "250g", "Restricted: External/practitioner use only."],
  ["MED-084", "billa-jilledu", "Billa jilledu", "Calotropis sp. (local var.)", "Calotropis procera", "medicinal", "raw-herbs", "External wound support", 230, 3, "250g", "Restricted: External use only."],
  ["MED-085", "nela-usiri", "Nela usiri", "Gale of the Wind (Bhumi Amla)", "Phyllanthus niruri", "medicinal", "raw-herbs", "Traditional liver wellness herb", 260, 4, "250g"],
  ["MED-086", "mukkudu-aku", "Mukkudu aku", "Regional Forest Herb", "Regional species", "medicinal", "raw-herbs", "Traditional cough support", 210, 3, "250g"],
  ["MED-087", "kuppinta", "Kuppinta", "Indian Copperleaf", "Acalypha indica", "medicinal", "raw-herbs", "Traditional skin & cough support", 210, 3, "250g"],
  ["MED-088", "raktamandalika", "Raktamandalika", "Indian Madder (Manjistha)", "Rubia cordifolia (ref.)", "medicinal", "roots-bark", "Traditional blood/skin cleansing", 340, 5, "250g"],
  ["MED-089", "chitra-moolam-tella", "Chitra moolam (Tella)", "White Leadwort", "Plumbago zeylanica", "medicinal", "roots-bark", "Traditional purified digestive use", 320, 4, "250g", "Restricted: Purified practitioner use only."],
  ["MED-090", "chitra-moolam-erra", "Chitra moolam (Erra)", "Red/Rose Leadwort", "Plumbago indica", "medicinal", "roots-bark", "Traditional purified skin use", 350, 5, "250g", "Restricted: Purified practitioner use only."],
  ["MED-091", "gajapippali", "Gajapippali", "Java Long Pepper", "Scindapsus officinalis", "medicinal", "seeds-fruits", "Traditional respiratory wellness", 380, 5, "250g"],
  ["MED-092", "kachuralu", "Kachuralu", "Spiked Ginger Lily (Karchoor)", "Curcuma zedoaria", "medicinal", "roots-bark", "Aromatic & skin care rhizome", 330, 5, "250g"],
  ["MED-093", "nalla-miriyalu-adavi", "Nalla miriyalu (Adavi)", "Wild Black Pepper", "Piper nigrum", "medicinal", "seeds-fruits", "Traditional cough & cold spice", 420, 6, "250g"],
  ["MED-094", "vayuvidangam", "Vayuvidangam", "False Black Pepper (Vidanga)", "Embelia ribes", "medicinal", "seeds-fruits", "Traditional digestive cleansing seed", 460, 6, "250g"],
  ["MED-095", "somaraji", "Somaraji", "Babchi (synonym)", "Cullen corylifolium", "medicinal", "seeds-fruits", "Traditional skin care seed", 310, 4, "250g"],
  ["MED-096", "kala-chandra", "Kala chandra", "Catechu (local variety)", "Senegalia catechu", "medicinal", "roots-bark", "Traditional dental care bark", 340, 5, "250g"],
  ["MED-097", "nara-mamidi", "Nara mamidi", "Soft Bollygum (Indian Laurel)", "Litsea glutinosa", "medicinal", "roots-bark", "External poultice for bone/joint aches", 280, 4, "250g"],
  ["MED-098", "pedda-manu", "Pedda manu", "Tree of Heaven (Maharukha)", "Ailanthus excelsa", "medicinal", "roots-bark", "Traditional fever & Vata bark", 250, 3, "250g"],
  ["MED-099", "pachhabottu-aku", "Pachhabottu aku", "Regional Wound Herb", "Regional species", "medicinal", "raw-herbs", "Traditional external wound leaf", 210, 3, "250g"],
  ["MED-100", "kondapindi", "Kondapindi", "Mountain Knotgrass (Pashanabheda)", "Aerva lanata", "medicinal", "raw-herbs", "Traditional kidney & urinary wellness", 270, 4, "250g"],

  // ===== 100 NATURAL FOOD CROPS (FOOD-001 to FOOD-100) =====
  ["FOOD-001", "jonna-tella", "Jonna (Tella jonna)", "White Sorghum", "Sorghum bicolor", "food", "millets-grains", "Staple millet grain", 110, 2, "500g"],
  ["FOOD-002", "pachha-jonna", "Pachha jonna", "Yellow Sorghum", "Sorghum bicolor", "food", "millets-grains", "Traditional millet grain", 115, 2, "500g"],
  ["FOOD-003", "sajja", "Sajja", "Pearl Millet (Bajra)", "Cenchrus americanus", "food", "millets-grains", "Nutritious drought-hardy millet", 100, 2, "500g"],
  ["FOOD-004", "ragi-chodi", "Ragi (Chodi)", "Finger Millet", "Eleusine coracana", "food", "millets-grains", "Calcium-rich traditional millet", 95, 2, "500g"],
  ["FOOD-005", "korra", "Korra", "Foxtail Millet", "Setaria italica", "food", "millets-grains", "Traditional low-GI millet", 120, 2, "500g"],
  ["FOOD-006", "sama", "Sama", "Little Millet", "Panicum sumatrense", "food", "millets-grains", "Easy-to-digest millet", 125, 2, "500g"],
  ["FOOD-007", "arika", "Arika", "Kodo Millet", "Paspalum scrobiculatum", "food", "millets-grains", "Fiber-rich traditional millet", 125, 2, "500g"],
  ["FOOD-008", "udalu", "Udalu", "Barnyard Millet", "Echinochloa frumentacea", "food", "millets-grains", "Fasting & light grain millet", 130, 2, "500g"],
  ["FOOD-009", "andukorra", "Andukorra", "Browntop Millet", "Urochloa ramosa", "food", "millets-grains", "Rare heirloom millet", 145, 2, "500g"],
  ["FOOD-010", "variga", "Variga", "Proso Millet", "Panicum miliaceum", "food", "millets-grains", "Traditional minor millet", 130, 2, "500g"],
  ["FOOD-011", "mokkajonna-podu", "Mokkajonna (Adavi/Podu)", "Heirloom Maize / Corn", "Zea mays", "food", "millets-grains", "Podu tribal farm maize", 90, 2, "500g"],
  ["FOOD-012", "budama-danyam", "Budama danyam (Metta danyam)", "Upland Dryland Paddy", "Oryza sativa (upland)", "food", "millets-grains", "Rainfed tribal rice variety", 140, 2, "500g"],
  ["FOOD-013", "erra-biyyam", "Erra biyyam", "Traditional Red Rice", "Oryza sativa (red var.)", "food", "millets-grains", "Unpolished heirloom red rice", 150, 2, "500g"],
  ["FOOD-014", "nalla-biyyam", "Nalla biyyam", "Black Rice", "Oryza sativa (black var.)", "food", "millets-grains", "Antioxidant-rich rare rice", 220, 3, "500g"],
  ["FOOD-015", "koya-vari", "Koya vari", "Koya Heritage Paddy", "Oryza sativa (regional)", "food", "millets-grains", "Traditional Koya tribe rice", 160, 2, "500g"],
  ["FOOD-016", "sannalu-metta-vari", "Sannalu (Metta vari)", "Fine Upland Rice", "Oryza sativa (upland fine)", "food", "millets-grains", "Aromatic rainfed rice", 155, 2, "500g"],
  ["FOOD-017", "veduru-biyyam", "Veduru biyyam", "Bamboo Rice", "Bambusa bambos (seeds)", "food", "millets-grains", "Rare wild-harvested bamboo seeds", 380, 5, "500g"],
  ["FOOD-018", "boddalu", "Boddalu", "Regional Minor Millet", "Regional millet sp.", "food", "millets-grains", "Traditional tribal millet", 140, 2, "500g"],
  ["FOOD-019", "gantaalu", "Gantaalu", "Pearl Millet (regional var.)", "Cenchrus americanus", "food", "millets-grains", "Traditional regional grain", 110, 2, "500g"],
  ["FOOD-020", "godhuma", "Godhuma", "Heirloom Wheat", "Triticum aestivum", "food", "millets-grains", "Locally grown traditional wheat", 95, 2, "500g"],
  ["FOOD-021", "kandi-podu", "Kandi (Adavi/Podu)", "Hill/Forest Pigeon Pea", "Cajanus cajan", "food", "pulses-legumes", "Traditional podu red gram", 140, 2, "500g"],
  ["FOOD-022", "nalla-kandi", "Nalla kandi", "Black Pigeon Pea", "Cajanus cajan (black)", "food", "pulses-legumes", "Rare heirloom pulse", 160, 2, "500g"],
  ["FOOD-023", "pesara", "Pesara", "Green Gram (Mung Bean)", "Vigna radiata", "food", "pulses-legumes", "Traditional whole green gram", 130, 2, "500g"],
  ["FOOD-024", "minumu", "Minumu", "Black Gram (Urad Bean)", "Vigna mungo", "food", "pulses-legumes", "Traditional whole black gram", 135, 2, "500g"],
  ["FOOD-025", "bobbara", "Bobbara", "Black-eyed Pea (Cowpea)", "Vigna unguiculata", "food", "pulses-legumes", "Protein-rich traditional pulse", 125, 2, "500g"],
  ["FOOD-026", "ulava", "Ulava (Adavi/Nattu)", "Horse Gram", "Macrotyloma uniflorum", "food", "pulses-legumes", "Hardy wild/native pulse", 110, 2, "500g"],
  ["FOOD-027", "anapa", "Anapa", "Field/Hyacinth Bean", "Lablab purpureus", "food", "pulses-legumes", "Traditional heirloom bean", 140, 2, "500g"],
  ["FOOD-028", "chikkudu-podu", "Chikkudu (Podu)", "Podu Hyacinth Bean", "Lablab purpureus (podu)", "food", "pulses-legumes", "Hill-grown broad bean", 145, 2, "500g"],
  ["FOOD-029", "nalla-chikkudu", "Nalla chikkudu", "Black Hyacinth Bean", "Lablab purpureus (black)", "food", "pulses-legumes", "Rare heirloom bean", 155, 2, "500g"],
  ["FOOD-030", "erra-chikkudu", "Erra chikkudu", "Red Hyacinth Bean", "Lablab purpureus (red)", "food", "pulses-legumes", "Traditional regional bean", 150, 2, "500g"],
  ["FOOD-031", "alasanda", "Alasanda", "Cowpea (regional var.)", "Vigna unguiculata", "food", "pulses-legumes", "Dryland tribal pulse", 125, 2, "500g"],
  ["FOOD-032", "senaga", "Senaga", "Chickpea (Bengal Gram)", "Cicer arietinum", "food", "pulses-legumes", "Traditional whole chickpea", 115, 2, "500g"],
  ["FOOD-033", "soya-bean-podu", "Soya bean (Podu)", "Podu Soybean", "Glycine max", "food", "pulses-legumes", "Locally grown oilseed legume", 110, 2, "500g"],
  ["FOOD-034", "tella-anapa", "Tella anapa", "White Hyacinth Bean", "Lablab purpureus (white)", "food", "pulses-legumes", "Light-colored heirloom bean", 145, 2, "500g"],
  ["FOOD-035", "moth-bean", "Moth bean (Mokka pesara)", "Moth Bean", "Vigna aconitifolia", "food", "pulses-legumes", "Drought-tolerant tribal legume", 130, 2, "500g"],
  ["FOOD-036", "tunki-pandlu", "Tunki pandlu", "Tendu Fruit (Coromandel Ebony)", "Diospyros melanoxylon", "food", "fruits-nuts", "Seasonal sweet wild forest fruit", 180, 3, "500g"],
  ["FOOD-037", "ippa-puvvu", "Ippa puvvu", "Dried Mahua Flowers", "Madhuca longifolia", "food", "fruits-nuts", "Seasonal staple tribal food", 350, 5, "500g"],
  ["FOOD-038", "ippa-kaya", "Ippa kaya", "Mahua Seeds/Fruit", "Madhuca longifolia", "food", "fruits-nuts", "Used for traditional edible oil", 220, 3, "500g"],
  ["FOOD-039", "morli-sara-pappu", "Morli / Sara pappu", "Chironji (Cuddapah Almond)", "Buchanania cochinchinensis", "food", "fruits-nuts", "Prized forest nut/kernel", 750, 10, "500g"],
  ["FOOD-040", "mamidi-adavi", "Mamidi (Adavi/Nattu)", "Wild/Native Mango", "Mangifera indica", "food", "fruits-nuts", "Seasonal forest mango", 160, 2, "500g"],
  ["FOOD-041", "jamu-neredu", "Jamu (Neredu)", "Java Plum (Jamun)", "Syzygium cumini", "food", "fruits-nuts", "Seasonal purple forest fruit", 190, 3, "500g"],
  ["FOOD-042", "chinnaneredu", "Chinnaneredu", "Small Wild Jamun", "Syzygium cumini (var.)", "food", "fruits-nuts", "Wild tangy forest berry", 180, 3, "500g"],
  ["FOOD-043", "regu", "Regu", "Indian Jujube (Ber)", "Ziziphus mauritiana", "food", "fruits-nuts", "Seasonal wild/dryland fruit", 140, 2, "500g"],
  ["FOOD-044", "ulliregu", "Ulliregu", "Wild Small Jujube", "Ziziphus oenoplia", "food", "fruits-nuts", "Tangy forest berry", 150, 2, "500g"],
  ["FOOD-045", "velaga-pandu", "Velaga", "Wood Apple", "Limonia acidissima", "food", "fruits-nuts", "Aromatic hard-shelled fruit", 160, 2, "500g"],
  ["FOOD-046", "maredu-pandu", "Maredu", "Bael Fruit", "Aegle marmelos", "food", "fruits-nuts", "Seasonal cooling forest fruit", 170, 2, "500g"],
  ["FOOD-047", "usiri-pandu", "Usiri", "Indian Gooseberry (Amla)", "Phyllanthus emblica", "food", "fruits-nuts", "Vitamin C rich wild fruit", 150, 2, "500g"],
  ["FOOD-048", "sitaphalam-adavi", "Sitaphalam (Adavi)", "Wild Custard Apple", "Annona squamosa", "food", "fruits-nuts", "Seasonal sweet forest fruit", 180, 3, "500g"],
  ["FOOD-049", "ramaphalam", "Ramaphalam", "Bullock's Heart", "Annona reticulata", "food", "fruits-nuts", "Creamy traditional fruit", 170, 2, "500g"],
  ["FOOD-050", "panasa-adavi", "Panasa (Adavi)", "Wild Jackfruit", "Artocarpus heterophyllus", "food", "fruits-nuts", "Seasonal forest jackfruit", 160, 2, "500g"],
  ["FOOD-051", "eetha-pandlu", "Eetha pandlu", "Wild Date Fruit", "Phoenix sylvestris", "food", "fruits-nuts", "Naturally sweet palm fruit", 190, 3, "500g"],
  ["FOOD-052", "thati-munjalu-pandu", "Thati munjalu & Thati pandu", "Ice Apple & Palmyra Fruit", "Borassus flabellifer", "food", "fruits-nuts", "Seasonal summer palm delicacy", 180, 3, "500g"],
  ["FOOD-053", "kalimi-kaya", "Kalimi kaya", "Caranda Plum (Karonda)", "Carissa carandas", "food", "fruits-nuts", "Tangy berry for pickles", 160, 2, "500g"],
  ["FOOD-054", "gubba-kaya", "Gubba kaya", "Regional Wild Forest Fruit", "Regional wild sp.", "food", "fruits-nuts", "Traditional seasonal fruit", 170, 2, "500g"],
  ["FOOD-055", "konda-mamidi", "Konda mamidi", "Hill Mango", "Mangifera indica (hill)", "food", "fruits-nuts", "Aromatic hill variety mango", 180, 3, "500g"],
  ["FOOD-056", "bikki-pandlu", "Bikki pandlu", "Indian Gardenia Fruit", "Gardenia gummifera", "food", "fruits-nuts", "Wild edible forest berry", 210, 3, "500g"],
  ["FOOD-057", "udugu-pandlu", "Udugu pandlu", "Sage-leaved Alangium Fruit", "Alangium salviifolium", "food", "fruits-nuts", "Seasonal forest berry", 190, 3, "500g"],
  ["FOOD-058", "chinta-pandu", "Chinta pandu", "Tamarind Pulp", "Tamarindus indica", "food", "fruits-nuts", "Sun-dried wild forest tamarind", 160, 2, "500g"],
  ["FOOD-059", "karu-jammulu", "Karu jammulu", "Wild Black Plum", "Syzygium spp.", "food", "fruits-nuts", "Wild forest berry", 190, 3, "500g"],
  ["FOOD-060", "pala-pandlu", "Pala pandlu", "Khirni Fruit", "Manilkara hexandra", "food", "fruits-nuts", "Sweet seasonal forest fruit", 220, 3, "500g"],
  ["FOOD-061", "thotakura-adavi", "Thotakura (Adavi/Gundu)", "Wild Amaranth Greens", "Amaranthus viridis", "food", "leafy-greens", "Nutrient-rich leafy green", 120, 2, "250g"],
  ["FOOD-062", "erra-thotakura", "Erra thotakura", "Red Amaranth Greens", "Amaranthus tricolor", "food", "leafy-greens", "Antioxidant-rich red green", 125, 2, "250g"],
  ["FOOD-063", "ganga-pavili", "Ganga pavili", "Common Purslane", "Portulaca oleracea", "food", "leafy-greens", "Cooling succulent leafy green", 130, 2, "250g"],
  ["FOOD-064", "ponnaganti-kura", "Ponnaganti", "Sessile Joyweed", "Alternanthera sessilis", "food", "leafy-greens", "Traditional leafy green", 125, 2, "250g"],
  ["FOOD-065", "bochali-bachhali", "Bochali (Bachhali)", "Malabar Spinach", "Basella alba", "food", "leafy-greens", "Vine leafy vegetable", 115, 2, "250g"],
  ["FOOD-066", "gongura-adavi", "Gongura (Adavi/Erra)", "Red Sorrel / Roselle Leaves", "Hibiscus sabdariffa", "food", "leafy-greens", "Signature tangy Telugu green", 130, 2, "250g"],
  ["FOOD-067", "puli-chinta", "Puli chinta", "Creeping Wood Sorrel", "Oxalis corniculata", "food", "leafy-greens", "Tangy wild leafy green", 140, 2, "250g"],
  ["FOOD-068", "tella-galijeru", "Tella galijeru", "White Punarnava / Horse Purslane", "Trianthema portulacastrum", "food", "leafy-greens", "Traditional wild leafy green", 140, 2, "250g"],
  ["FOOD-069", "erra-galijeru", "Erra galijeru", "Red Punarnava", "Boerhavia diffusa", "food", "leafy-greens", "Traditional medicinal leafy green", 150, 2, "250g"],
  ["FOOD-070", "munaga-aku", "Munaga aku", "Moringa (Drumstick) Leaves", "Moringa oleifera", "food", "leafy-greens", "Superfood dried/fresh leaf", 180, 3, "250g"],
  ["FOOD-071", "chinta-chiguru", "Chinta chiguru", "Tender Tamarind Leaves", "Tamarindus indica", "food", "leafy-greens", "Seasonal tangy delicacy", 220, 3, "250g"],
  ["FOOD-072", "tella-chiguru-botku", "Tella chiguru (Botku)", "Tender Forest Shoots (Botku)", "Regional forest tree", "food", "leafy-greens", "Seasonal tribal leafy delicacy", 210, 3, "250g"],
  ["FOOD-073", "boddu-malle-aku", "Boddu malle aku", "Wild Forest Leafy Green", "Regional wild sp.", "food", "leafy-greens", "Foraged Godavari valley green", 160, 2, "250g"],
  ["FOOD-074", "karu-aku", "Karu aku", "Wild Forest Green", "Regional wild sp.", "food", "leafy-greens", "Traditional seasonal green", 150, 2, "250g"],
  ["FOOD-075", "chennangi-aku", "Chennangi aku", "Queen's Crape Myrtle Leaves", "Lagerstroemia speciosa", "food", "leafy-greens", "Traditional foraged green", 160, 2, "250g"],
  ["FOOD-076", "banka-aku", "Banka aku", "Wild Mucilaginous Green", "Regional wild sp.", "food", "leafy-greens", "Traditional culinary leaf", 150, 2, "250g"],
  ["FOOD-077", "pindikura", "Pindikura", "Mountain Knotgrass Leaves", "Aerva lanata", "food", "leafy-greens", "Traditional wellness leafy green", 150, 2, "250g"],
  ["FOOD-078", "gummadi-aku", "Gummadi aku", "Pumpkin Leaves", "Cucurbita maxima", "food", "leafy-greens", "Tender vine leafy green", 120, 2, "250g"],
  ["FOOD-079", "chikkudu-aku", "Chikkudu aku", "Hyacinth Bean Leaves", "Lablab purpureus", "food", "leafy-greens", "Seasonal podu farm green", 130, 2, "250g"],
  ["FOOD-080", "thummikura", "Thummikura", "Dronapushpi Leaves", "Leucas aspera", "food", "leafy-greens", "Traditional wild culinary/herb leaf", 150, 2, "250g"],
  ["FOOD-081", "nalla-gadda", "Nalla gadda", "Wild Forest Yam/Tuber", "Dioscorea spp.", "food", "tubers-wild-foods", "Foraged tribal tuber", 180, 3, "500g"],
  ["FOOD-082", "cheni-gadda", "Cheni gadda", "Regional Wild Tuber", "Dioscorea spp.", "food", "tubers-wild-foods", "Seasonal tribal root vegetable", 170, 2, "500g"],
  ["FOOD-083", "kanda-gadda", "Kanda gadda", "Elephant Foot Yam", "Amorphophallus paeoniifolius", "food", "tubers-wild-foods", "Traditional earthy tuber", 120, 2, "500g"],
  ["FOOD-084", "pendaalam-adavi", "Pendaalam (Adavi)", "Wild Purple/Greater Yam", "Dioscorea alata", "food", "tubers-wild-foods", "Foraged wild yam", 160, 2, "500g"],
  ["FOOD-085", "chama-gadda", "Chama gadda", "Taro Root (Colocasia)", "Colocasia esculenta", "food", "tubers-wild-foods", "Traditional starchy tuber", 110, 2, "500g"],
  ["FOOD-086", "mukkudu-gadda", "Mukkudu gadda", "Regional Forest Tuber", "Dioscorea spp.", "food", "tubers-wild-foods", "Seasonal forest root", 170, 2, "500g"],
  ["FOOD-087", "veduru-kommulu", "Veduru kommulu", "Wild Bamboo Shoots", "Bambusa bambos", "food", "tubers-wild-foods", "Monsoon forest delicacy", 280, 4, "500g"],
  ["FOOD-088", "putta-godugulu", "Putta godugulu", "Wild Termite Mushrooms", "Termitomyces spp.", "food", "tubers-wild-foods", "Rare monsoon forest mushrooms", 450, 6, "500g"],
  ["FOOD-089", "bodakakara", "Bodakakara (Adavi kakara)", "Spine Gourd", "Momordica dioica", "food", "tubers-wild-foods", "Monsoon seasonal forest vegetable", 220, 3, "500g"],
  ["FOOD-090", "donda-kaya-adavi", "Donda kaya (Adavi)", "Wild Ivy Gourd", "Coccinia grandis", "food", "tubers-wild-foods", "Foraged climbing gourd", 140, 2, "500g"],
  ["FOOD-091", "adavi-beerakaya", "Adavi beerakaya", "Wild Ridge Gourd", "Luffa acutangula (wild)", "food", "tubers-wild-foods", "Seasonal wild vegetable", 140, 2, "500g"],
  ["FOOD-092", "adavi-sorakaya", "Adavi sorakaya", "Wild Bottle Gourd", "Lagenaria siceraria (wild)", "food", "tubers-wild-foods", "Seasonal wild gourd", 130, 2, "500g"],
  ["FOOD-093", "gummadi-kaya-podu", "Gummadi kaya (Podu)", "Podu Heirloom Pumpkin", "Cucurbita maxima", "food", "tubers-wild-foods", "Tribal farm-grown pumpkin", 100, 2, "500g"],
  ["FOOD-094", "vankaya-mulla", "Vankaya (Nattu/Mulla)", "Spiny Native Eggplant", "Solanum melongena", "food", "tubers-wild-foods", "Heirloom native brinjal", 120, 2, "500g"],
  ["FOOD-095", "pachhi-mirapa-podu", "Pachhi mirapa (Podu)", "Podu Hill Chili", "Capsicum annuum", "food", "tubers-wild-foods", "Spicy tribal farm chili", 160, 2, "500g"],
  ["FOOD-096", "adavi-nune-ginjalu", "Adavi nune ginjalu (Gulla/Nuvvulu)", "Wild Oilseeds / Niger Seed", "Guizotia abyssinica", "food", "tubers-wild-foods", "Traditional oilseed crop", 210, 3, "500g"],
  ["FOOD-097", "konda-nuvvulu", "Konda nuvvulu", "Hill Sesame", "Sesamum indicum", "food", "tubers-wild-foods", "Aromatic hill sesame seeds", 230, 3, "500g"],
  ["FOOD-098", "avise", "Avise", "Flaxseed (Linseed)", "Linum usitatissimum", "food", "tubers-wild-foods", "Omega-3 rich seed", 180, 3, "500g"],
  ["FOOD-099", "adavi-thenne", "Adavi thenne", "Wild Rock/Forest Honey", "Apis dorsata (source)", "food", "tubers-wild-foods", "Raw multifloral forest honey", 650, 8, "500g"],
  ["FOOD-100", "thati-tegalu", "Thati tegalu", "Palmyra Sprouts/Shoots", "Borassus flabellifer", "food", "tubers-wild-foods", "Seasonal fiber-rich palm shoot", 180, 3, "500g"],
];

export const products: Product[] = rawProducts.map(toProduct);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}
export const subCategories = {
  medicinal: [
    { value: "raw-herbs", label: "Raw Herbs" },
    { value: "roots-bark", label: "Roots & Bark" },
    { value: "seeds-fruits", label: "Seeds & Fruits" },
    { value: "resins-powders", label: "Resins & Powders" },
  ],
  food: [
    { value: "millets-grains", label: "Millets & Grains" },
    { value: "pulses-legumes", label: "Pulses & Legumes" },
    { value: "fruits-nuts", label: "Fruits & Nuts" },
    { value: "leafy-greens", label: "Leafy Greens" },
    { value: "tubers-wild-foods", label: "Tubers & Wild Foods" },
  ],
};

export function formatPrice(amount: number, currency: "INR" | "USD" = "INR"): string {
  if (amount === 0) return "Inquiry Only";
  return currency === "INR"
    ? `₹${amount.toLocaleString("en-IN")}`
    : `$${amount.toFixed(2)}`;
}
