export type ExportCategoryId =
  | 'himalayan-pink-salt'
  | 'pakistani-rice'
  | 'sesame-seeds'
  | 'dehydrated-onion'
  | 'moringa-products';

export interface ProductSpecField {
  label: string;
  value: string;
  placeholder?: string;
  note?: string;
}

export interface ProductVariety {
  slug: string;
  name: string;
  categoryId: ExportCategoryId | 'imported-spices';
  categoryName: string;
  tradeType: 'export' | 'import';
  subGroup?: string;
  shortDescription: string;
  longDescription: string;
  origin: string;
  image?: string;
  imageAlt: string;
  availableOptions?: string[];
  applications?: string[];
  packagingOptions?: string[];
  storageInfo?: string;
  shelfLifeNote?: string;
  disclaimer?: string;
  specs: ProductSpecField[];
}

export interface ExportCategory {
  id: ExportCategoryId;
  name: string;
  shortName: string;
  heading: string;
  origin: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  highlights?: string[];
  extraSectionTitle?: string;
  extraSectionBody?: string;
}

export const CATEGORY_IMAGES = {
  hero: '/src/assets/images/hero_trade_commodities_1797787664967.jpg',
  salt: '/src/assets/images/himalayan_pink_salt_1797787665357.jpg',
  rice: '/src/assets/images/pakistani_basmati_rice_1797787666678.jpg',
  sesame: '/src/assets/images/sesame_seeds_collection_1797787669911.jpg',
  onion: '/src/assets/images/dehydrated_onion_products_1797787666137.jpg',
  moringa: '/src/assets/images/moringa_products_showcase_1797787667087.jpg',
} as const;

export const EXPORT_CATEGORIES: ExportCategory[] = [
  {
    id: 'himalayan-pink-salt',
    name: 'Himalayan Pink Salt Products',
    shortName: 'Pink Himalayan Salt',
    heading: 'Pink Himalayan Salt Products',
    origin: 'Khewra, Punjab, Pakistan',
    summary: 'Edible pink salt, salt lamps, decorative shapes, animal lick salt, spa tiles, and salt crockery sourced from Khewra.',
    intro:
      "Our Himalayan pink salt range is sourced from Pakistan's renowned Khewra salt region in Punjab, supplied for food, wellness, livestock, and decorative markets worldwide.",
    image: CATEGORY_IMAGES.salt,
    imageAlt: 'Khewra Himalayan pink salt crystal chunks, fine edible pink salt dish, and carved salt lamp',
    extraSectionTitle: 'Khewra Salt Region Origin',
    extraSectionBody:
      'Every product format is prepared according to buyer grain size, carving, weight, and food-grade or retail packaging specifications.',
  },
  {
    id: 'pakistani-rice',
    name: 'Pakistani Rice',
    shortName: 'Pakistani Rice',
    heading: 'Premium Pakistani Rice',
    origin: 'Punjab & Sindh, Pakistan',
    summary: 'Aromatic Basmati (1121, D-98, Super Kernel, 1509) and non-Basmati (PK 386, IRRI-6, IRRI-9) varieties in bulk and private label.',
    intro:
      "Drawing from Pakistan's rice-growing heritage across Punjab and Sindh, we coordinate Basmati and non-Basmati rice supplies tailored to buyer grade, processing, and packaging requirements.",
    image: CATEGORY_IMAGES.rice,
    imageAlt: 'Extra-long grain Pakistani 1121 Basmati rice spilling from a jute linen sack with wooden scoop',
    highlights: ['Gujranwala', 'Hafizabad', 'Sheikhupura', 'Sialkot', 'Narowal', 'Lahore', 'Sindh Belt'],
    extraSectionTitle: 'Major Rice-Growing Regions & Supply Process',
    extraSectionBody:
      'Our rice sourcing connects with established rice-producing districts across Punjab (Gujranwala, Hafizabad, Sheikhupura, Sialkot, Narowal, Lahore) and Sindh. Processing availability varies by variety and buyer contract — confirm exact specs prior to shipment.',
  },
  {
    id: 'sesame-seeds',
    name: 'Sesame Seeds',
    shortName: 'Sesame Seeds',
    heading: 'Premium Pakistani Sesame Seeds',
    origin: 'Punjab & Sindh, Pakistan',
    summary: 'Natural, machine-cleaned, Sortex-cleaned, hulled white, and natural black sesame seeds for bakery and food industries.',
    intro:
      'Selected Pakistani sesame seeds processed to match culinary, bakery, tahini, confectionery, and oil-seed requirements across international markets.',
    image: CATEGORY_IMAGES.sesame,
    imageAlt: 'Three ceramic bowls displaying natural white, hulled white, and natural black sesame seeds',
  },
  {
    id: 'dehydrated-onion',
    name: 'Dehydrated Onion Products',
    shortName: 'Dehydrated Onions',
    heading: 'Dehydrated Onion Ingredients',
    origin: 'Pakistan (Processed Supply)',
    summary: 'Dehydrated onion powder, flakes, granules, chopped/minced onion, crispy fried onions, and retail seasoning blends.',
    intro:
      'Consistent dehydrated onion ingredients suited for seasoning blenders, soups, instant noodles, ready meals, catering, and private-label retail packs.',
    image: CATEGORY_IMAGES.onion,
    imageAlt: 'Porcelain dishes showing dehydrated onion flakes, fine onion powder, and minced granules',
  },
  {
    id: 'moringa-products',
    name: 'Moringa Products',
    shortName: 'Moringa Products',
    heading: 'Natural Moringa Products from Pakistan',
    origin: 'Pakistan (Cultivated Supply)',
    summary: 'Moringa leaf powder, capsules, seed oil, and leaf tea for nutraceutical, wellness, and private-label brands.',
    intro:
      'Botanical moringa ingredients sourced from agricultural growing areas in Pakistan and offered in bulk, customized packaging, and private-label formats.',
    image: CATEGORY_IMAGES.moringa,
    imageAlt: 'Moringa leaf powder in ceramic bowl alongside golden moringa seed oil dropper bottle and dried leaves',
    extraSectionTitle: 'Pakistani Moringa Sourcing',
    extraSectionBody:
      'Moringa oleifera thrives naturally in Punjab and southern agricultural plains of Pakistan. Organic or third-party certification requirements are coordinated per buyer specification and verified against supplier documentation prior to claiming.',
  },
];

export const RICE_SUPPLY_STEPS = [
  'Product selection',
  'Quality verification',
  'Processing',
  'Sorting and polishing',
  'Packaging',
  'Export documentation',
  'Shipment coordination',
];

export const RICE_PROCESSING_OPTIONS = [
  'Long Grain White / Raw Rice',
  'Steam Rice',
  'Sella / Parboiled Rice',
  'Golden Sella Rice',
  'Brown Rice',
];

export const SESAME_COMPARISON = [
  {
    type: 'Natural Sesame',
    appearance: 'Cream to off-white with outer hull intact',
    cleaning: 'Initial farm/basic cleaning',
    bestFor: 'Oil crushing, conventional trade, downstream cleaning',
  },
  {
    type: 'Machine-Cleaned',
    appearance: 'Uniform natural color, reduced foreign matter',
    cleaning: 'Mechanical sieving, destoning & aspiration',
    bestFor: 'General food trade and further Sortex grading',
  },
  {
    type: 'Sortex-Cleaned',
    appearance: 'Bright, consistent seed profile, minimal discolored seeds',
    cleaning: 'Optical color-sorting after machine cleaning',
    bestFor: 'Bakery toppings, snacks, and export-grade bulk supply',
  },
  {
    type: 'Hulled Sesame',
    appearance: 'Pearly pure white, hull removed',
    cleaning: 'Mechanical/wet hulling, drying & optical sorting',
    bestFor: 'Premium bakery, tahini, confectionery, and halva',
  },
];

const standardRiceSpecs = (varietyHint: string): ProductSpecField[] => [
  { label: 'Average Grain Length (mm)', value: 'To be confirmed by grade / crop', placeholder: 'e.g., Buyer target (mm)', note: `${varietyHint} — specify target AGL` },
  { label: 'Moisture (%)', value: 'To be confirmed by specification', placeholder: 'e.g., Max % per contract' },
  { label: 'Broken (%)', value: 'To be confirmed by buyer grade', placeholder: 'e.g., 1%, 2%, 5%, etc.' },
  { label: 'Chalky Grains (%)', value: 'To be confirmed by specification', placeholder: 'e.g., Max % per lab report' },
  { label: 'Damaged / Discolored Grains (%)', value: 'To be confirmed by specification', placeholder: 'e.g., Max % allowed' },
  { label: 'Foreign Matter (%)', value: 'To be confirmed by specification', placeholder: 'e.g., Nil / Max %' },
  { label: 'Purity (%)', value: 'To be confirmed by specification', placeholder: 'e.g., Varietal purity target' },
  { label: 'Natural Admixture (%)', value: 'To be confirmed by specification', placeholder: 'e.g., Max admixture %' },
  { label: 'Packaging Options', value: 'PP, Non-Woven, Jute, BOPP, or Private Label (1kg–50kg)', placeholder: 'Specify bag type & weight' },
];

export const EXPORT_PRODUCTS: ProductVariety[] = [
  {
    slug: 'edible-pink-himalayan-salt',
    name: 'Edible Pink Himalayan Salt',
    categoryId: 'himalayan-pink-salt',
    categoryName: 'Himalayan Pink Salt Products',
    tradeType: 'export',
    subGroup: 'Edible Salt',
    shortDescription: 'Fine, coarse, extra fine, and powdered edible pink salt supplied in food-grade, bulk, and customized packaging.',
    longDescription:
      'Sourced from the Khewra salt mines in Punjab, Pakistan, our edible Himalayan pink salt range is available in multiple grain sizes for retail distribution, food service, grinders, and food manufacturing.',
    origin: 'Khewra, Punjab, Pakistan',
    image: CATEGORY_IMAGES.salt,
    imageAlt: 'Edible Khewra Himalayan pink salt granules and crystals',
    availableOptions: ['Fine Pink Salt', 'Coarse Pink Salt', 'Extra Fine Pink Salt', 'Pink Salt Powder'],
    packagingOptions: ['Food-grade retail pouches & jars', 'Grinder refills', '25 kg / 50 kg PP woven bags', '1 MT jumbo bags', 'Customized private-label packs'],
    applications: ['Culinary seasoning', 'Food manufacturing', 'Retail grinders & table salt', 'Brining & food service'],
    specs: [
      { label: 'Varieties Available', value: 'Fine, Coarse, Extra Fine, Pink Salt Powder' },
      { label: 'Grain Size', value: 'Buyer-selectable mesh / mm range (confirm on quote)', placeholder: 'e.g., 0.2–0.5mm / 1–3mm' },
      { label: 'Color Profile', value: 'Natural light pink to deep rose pink' },
      { label: 'Packaging Type', value: 'Food-grade bulk bags, jumbo bags, or private-label retail' },
      { label: 'Lab Testing / COA', value: 'Available upon buyer request prior to shipment' },
    ],
  },
  {
    slug: 'himalayan-salt-lamps',
    name: 'Himalayan Salt Lamps',
    categoryId: 'himalayan-pink-salt',
    categoryName: 'Himalayan Pink Salt Products',
    tradeType: 'export',
    subGroup: 'Lamps & Lighting',
    shortDescription: 'Hand-finished natural and decorative salt lamps offered in assorted shapes, weights, and electrical fittings.',
    longDescription:
      'Authentic carved pink salt lamps sourced from Khewra rock salt blocks. Available in natural rough-hewn forms and crafted decorative silhouettes suitable for home decor, retail, and gifting markets.',
    origin: 'Khewra, Punjab, Pakistan',
    image: CATEGORY_IMAGES.salt,
    imageAlt: 'Glowing natural carved Himalayan pink salt lamp',
    availableOptions: ['Natural Salt Lamps', 'Decorative Salt Lamps', 'Multiple shapes & weight ranges'],
    packagingOptions: ['Individual protective inner boxes', 'Export master cartons', 'Shrink-wrapped palletized shipments', 'Custom branded retail boxes'],
    applications: ['Home & hospitality decor', 'Gift & lifestyle retail', 'Wellness & spa interiors'],
    specs: [
      { label: 'Formats', value: 'Natural rough-cut & crafted decorative shapes' },
      { label: 'Weight Range', value: 'Customizable per SKU (specify target weight range)' },
      { label: 'Base Material', value: 'Wood or marble base (as specified)' },
      { label: 'Electrical Fittings', value: 'Country-specific plug/cord options confirmed per destination' },
      { label: 'Packaging', value: 'Individual box + export carton (private label available)' },
    ],
  },
  {
    slug: 'himalayan-salt-decorative-shapes',
    name: 'Himalayan Salt Decorative Shapes',
    categoryId: 'himalayan-pink-salt',
    categoryName: 'Himalayan Pink Salt Products',
    tradeType: 'export',
    subGroup: 'Decorative Craft',
    shortDescription: 'Salt hearts, spheres, animal shapes, and customized carved decorative products for global giftware trade.',
    longDescription:
      'Artisan-carved Himalayan pink salt decor crafted to buyer dimensions and shapes, ranging from classic hearts and balls to bespoke animal and seasonal motifs.',
    origin: 'Khewra, Punjab, Pakistan',
    image: CATEGORY_IMAGES.salt,
    imageAlt: 'Carved Himalayan pink salt decorative crystal shapes',
    availableOptions: ['Salt Hearts', 'Salt Balls', 'Decorative Salt Shapes', 'Animal Shapes', 'Customized Decorative Products'],
    packagingOptions: ['Individually cushioned gift boxes', 'Export corrugated cartons', 'Customized retail labeling'],
    applications: ['Specialty gift shops', 'Interior decoration', 'Seasonal retail assortments'],
    specs: [
      { label: 'Shape Options', value: 'Hearts, Balls, Animal Shapes, Custom Carved Designs' },
      { label: 'Finish', value: 'Smooth carved or matte natural finish' },
      { label: 'Size & Weight', value: 'Per buyer design specification' },
      { label: 'MOQ & Customization', value: 'Confirmed upon design & quantity inquiry' },
    ],
  },
  {
    slug: 'himalayan-animal-lick-salt',
    name: 'Himalayan Animal Lick Salt',
    categoryId: 'himalayan-pink-salt',
    categoryName: 'Himalayan Pink Salt Products',
    tradeType: 'export',
    subGroup: 'Livestock Salt',
    shortDescription: 'Natural pink animal lick salt and cut lick blocks in assorted sizes and weights for livestock and equine markets.',
    longDescription:
      'Solid Khewra rock salt licks supplied for cattle, horses, sheep, goats, and other livestock operations, available as natural rope-hung lumps or precision-cut rectangular blocks.',
    origin: 'Khewra, Punjab, Pakistan',
    image: CATEGORY_IMAGES.salt,
    imageAlt: 'Natural pink rock salt chunks for livestock animal lick blocks',
    availableOptions: ['Natural Pink Animal Lick Salt (with or without rope)', 'Salt Lick Blocks', 'Multiple sizes & weights'],
    packagingOptions: ['Individual shrink-wrap', 'Carton packs', 'Heavy-duty palletized bulk loads'],
    applications: ['Cattle & dairy farming', 'Equine & horse stables', 'Sheep, goats, and general livestock'],
    disclaimer:
      'Nutritional suitability and mineral composition should be supported by appropriate product testing and verified against destination feed regulations.',
    specs: [
      { label: 'Product Forms', value: 'Natural drilled lumps (rope optional) & cut blocks' },
      { label: 'Weight Options', value: 'Assorted weights per buyer requirement (specify kg)' },
      { label: 'Target Animals', value: 'Livestock, cattle, horses, and other animals' },
      { label: 'Testing & Compliance', value: 'Mineral/nutritional composition confirmed via lab testing where required' },
    ],
  },
  {
    slug: 'himalayan-salt-tiles-spa',
    name: 'Himalayan Salt Tiles for Spa',
    categoryId: 'himalayan-pink-salt',
    categoryName: 'Himalayan Pink Salt Products',
    tradeType: 'export',
    subGroup: 'Spa & Architecture',
    shortDescription: 'Pink salt tiles, structural salt bricks, wall tiles, and customized dimensions for spas and salt rooms.',
    longDescription:
      'Precision-cut Himalayan pink salt bricks and tiles prepared for backlit wellness walls, saunas, halotherapy rooms, and architectural hospitality projects.',
    origin: 'Khewra, Punjab, Pakistan',
    image: CATEGORY_IMAGES.salt,
    imageAlt: 'Cut pink Himalayan salt bricks and wall tiles',
    availableOptions: ['Pink Salt Tiles', 'Salt Bricks', 'Salt Wall Tiles', 'Customized Salt Tiles'],
    packagingOptions: ['Foam-separated wooden crates', 'Reinforced export cartons', 'Palletized container loads'],
    applications: ['Salt therapy rooms', 'Saunas & spas', 'Hospitality feature walls'],
    specs: [
      { label: 'Tile / Brick Formats', value: 'Standard flat tiles, rectangular bricks, custom cuts' },
      { label: 'Dimensions', value: 'Specify L × W × Thickness upon inquiry' },
      { label: 'Surface Finish', value: 'Flat smooth-cut or natural rough-face' },
      { label: 'Transit Protection', value: 'Reinforced wooden crating or cushioned pallet packaging' },
    ],
  },
  {
    slug: 'himalayan-salt-crockery',
    name: 'Himalayan Salt Crockery',
    categoryId: 'himalayan-pink-salt',
    categoryName: 'Himalayan Pink Salt Products',
    tradeType: 'export',
    subGroup: 'Culinary & Tabletop',
    shortDescription: 'Salt plates, bowls, serving platters, cooking slabs, and BBQ slabs crafted from solid pink salt.',
    longDescription:
      'Solid carved Khewra pink salt culinary slabs and tableware designed for chilled presentation, grilling, roasting, and hospitality table service.',
    origin: 'Khewra, Punjab, Pakistan',
    image: CATEGORY_IMAGES.salt,
    imageAlt: 'Solid carved Himalayan pink salt serving slabs and tabletop crockery',
    availableOptions: ['Salt Plates', 'Salt Bowls', 'Salt Serving Platters', 'Salt Cooking Slabs', 'Salt BBQ Slabs'],
    packagingOptions: ['Individual padded retail boxes', 'Gift packaging with care inserts', 'Master export cartons'],
    applications: ['Restaurants & hospitality', 'Retail cookware & BBQ', 'Chilled appetizer & dessert plating'],
    specs: [
      { label: 'Item Range', value: 'Plates, Bowls, Serving Platters, Cooking & BBQ Slabs' },
      { label: 'Dimensions', value: 'Standard or custom-cut per buyer SKU' },
      { label: 'Food-Contact Note', value: 'Care, heating, and food-contact documentation supplied upon request' },
      { label: 'Branding', value: 'Custom box printing and private labeling available' },
    ],
  },
  {
    slug: '1121-basmati-rice',
    name: '1121 Basmati Rice',
    categoryId: 'pakistani-rice',
    categoryName: 'Pakistani Rice',
    tradeType: 'export',
    subGroup: 'Basmati Rice',
    shortDescription: 'Extra-long grain Pakistani Basmati prized globally for elongation, aroma, and premium presentation.',
    longDescription:
      '1121 Basmati is Pakistan’s premier extra-long grain aromatic rice variety, widely requested for biryani, hospitality, retail private-label packs, and bulk wholesale trade.',
    origin: 'Punjab Rice Belt, Pakistan',
    image: CATEGORY_IMAGES.rice,
    imageAlt: 'Extra-long grain Pakistani 1121 Basmati rice',
    availableOptions: ['Long Grain White / Raw (confirm availability)', 'Steam Rice', 'Sella / Parboiled Rice', 'Golden Sella Rice', 'Brown Rice (subject to order)'],
    packagingOptions: ['1 kg, 2 kg, 5 kg, 10 kg retail bags', '20 kg, 25 kg, 40 kg, 50 kg PP / Non-Woven / Jute / BOPP bags', 'Private label export bags'],
    applications: ['Retail branded rice packs', 'Restaurants & catering', 'Wholesale import distribution'],
    disclaimer: 'Availability of specific processing types varies by crop, mill supply, and buyer contract. Confirm final lab specifications before shipment.',
    specs: standardRiceSpecs('1121 Basmati'),
  },
  {
    slug: 'd-98-basmati-rice',
    name: 'D-98 Basmati Rice',
    categoryId: 'pakistani-rice',
    categoryName: 'Pakistani Rice',
    tradeType: 'export',
    subGroup: 'Basmati Rice',
    shortDescription: 'Traditional aromatic Pakistani Basmati valued for distinct fragrance and soft cooked grain texture.',
    longDescription:
      'D-98 Basmati delivers classic Pakistani aromatic character and slender grain structure, suitable for buyers seeking traditional culinary quality.',
    origin: 'Punjab Rice Belt, Pakistan',
    image: CATEGORY_IMAGES.rice,
    imageAlt: 'Pakistani D-98 Basmati rice grains',
    availableOptions: ['Long Grain White / Raw', 'Steam Rice', 'Brown Rice (subject to availability)'],
    packagingOptions: ['Retail private-label bags', '25 kg / 40 kg / 50 kg PP, jute, or non-woven sacks'],
    applications: ['Traditional culinary retail', 'Middle East & European ethnic trade', 'Specialty food service'],
    disclaimer: 'Processing options depend on seasonal stock and supplier availability. Exact values are confirmed per batch sample.',
    specs: standardRiceSpecs('D-98 Basmati'),
  },
  {
    slug: 'super-kernel-basmati-rice',
    name: 'Super Kernel Basmati Rice',
    categoryId: 'pakistani-rice',
    categoryName: 'Pakistani Rice',
    tradeType: 'export',
    subGroup: 'Basmati Rice',
    shortDescription: 'Classic fragrant Pakistani Basmati recognized for balanced grain length, natural aroma, and cooking integrity.',
    longDescription:
      'Sourced from traditional Basmati-growing zones of Punjab including Gujranwala, Hafizabad, Sheikhupura, Sialkot, and Narowal, Super Kernel remains a benchmark variety for discerning global importers.',
    origin: 'Punjab, Pakistan (Gujranwala / Hafizabad / Sheikhupura / Sialkot)',
    image: CATEGORY_IMAGES.rice,
    imageAlt: 'Pakistani Super Kernel Basmati aromatic white rice',
    availableOptions: ['Long Grain White / Raw', 'Steam Rice', 'Sella / Parboiled (where available)', 'Brown Rice (where available)'],
    packagingOptions: ['Custom retail pouches & cotton bags', '20 kg / 25 kg / 40 kg / 50 kg bulk sacks'],
    applications: ['Premium retail shelves', 'Hospitality kitchens', 'Specialty wholesale distribution'],
    disclaimer: 'Not every processing format is continuously stocked; confirm availability and exact crop specs prior to contract.',
    specs: standardRiceSpecs('Super Kernel Basmati'),
  },
  {
    slug: '1509-basmati-rice',
    name: '1509 Basmati Rice',
    categoryId: 'pakistani-rice',
    categoryName: 'Pakistani Rice',
    tradeType: 'export',
    subGroup: 'Basmati Rice',
    shortDescription: 'High-value extra-long grain Basmati offering competitive positioning and strong catering performance.',
    longDescription:
      '1509 Basmati provides slender grain length and clean cooked appearance, making it a practical option for food-service distributors and competitive retail programs.',
    origin: 'Punjab Rice Belt, Pakistan',
    image: CATEGORY_IMAGES.rice,
    imageAlt: 'Pakistani 1509 Basmati rice in neutral studio setting',
    availableOptions: ['Long Grain White / Raw', 'Steam Rice', 'Sella / Parboiled Rice', 'Golden Sella Rice'],
    packagingOptions: ['1 kg–10 kg private-label packs', '25 kg / 40 kg / 50 kg PP, BOPP, or non-woven bags'],
    applications: ['Catering & food service', 'Competitive retail programs', 'Wholesale trade'],
    disclaimer: 'Final moisture, broken, and grain-length parameters are confirmed against pre-shipment sample and buyer contract.',
    specs: standardRiceSpecs('1509 Basmati'),
  },
  {
    slug: 'pk-386-rice',
    name: 'PK 386 Rice',
    categoryId: 'pakistani-rice',
    categoryName: 'Pakistani Rice',
    tradeType: 'export',
    subGroup: 'Non-Basmati Rice',
    shortDescription: 'Long-grain non-Basmati Pakistani rice suited for high-volume wholesale, catering, and institutional buyers.',
    longDescription:
      'PK 386 is a widely traded long-grain non-Basmati variety offering dependable cooking yield and accessible pricing for bulk export markets.',
    origin: 'Punjab & Sindh, Pakistan',
    image: CATEGORY_IMAGES.rice,
    imageAlt: 'Pakistani PK 386 non-Basmati long grain rice',
    availableOptions: ['Long Grain White / Raw', 'Steam Rice (where available)', 'Sella / Parboiled (where available)'],
    packagingOptions: ['25 kg / 40 kg / 50 kg PP woven sacks', 'Buyer-specified export bags'],
    applications: ['Wholesale trade', 'Institutional catering', 'Regional retail staples'],
    disclaimer: 'Specifications depend on crop grade and requested milling parameters.',
    specs: standardRiceSpecs('PK 386 Non-Basmati'),
  },
  {
    slug: 'irri-6-rice',
    name: 'IRRI-6 Rice',
    categoryId: 'pakistani-rice',
    categoryName: 'Pakistani Rice',
    tradeType: 'export',
    subGroup: 'Non-Basmati Rice',
    shortDescription: 'Versatile staple non-Basmati white and parboiled rice exported extensively in bulk container loads.',
    longDescription:
      'Sourced predominantly from Sindh and southern Punjab rice corridors, IRRI-6 is a high-demand long-grain non-Basmati staple across Africa, Middle East, and Asia.',
    origin: 'Sindh & Southern Punjab, Pakistan',
    image: CATEGORY_IMAGES.rice,
    imageAlt: 'Bulk Pakistani IRRI-6 non-Basmati white rice',
    availableOptions: ['White / Raw Rice', 'Sella / Parboiled Rice', 'Multiple broken % grades per contract'],
    packagingOptions: ['25 kg / 50 kg PP woven bags', 'Jumbo bags (subject to order)', 'Private label printing'],
    applications: ['Bulk staple food supply', 'Public/private distribution', 'Food processing & milling'],
    disclaimer: 'Broken grain percentage, polishing level, and moisture are tailored to buyer specification.',
    specs: standardRiceSpecs('IRRI-6 Non-Basmati'),
  },
  {
    slug: 'irri-9-rice',
    name: 'IRRI-9 Rice',
    categoryId: 'pakistani-rice',
    categoryName: 'Pakistani Rice',
    tradeType: 'export',
    subGroup: 'Non-Basmati Rice',
    shortDescription: 'Extra-long non-Basmati Pakistani rice combining clean visual profile with practical bulk value.',
    longDescription:
      'IRRI-9 offers elongated grains among non-Basmati varieties, appealing to importers looking for attractive cooked plate appearance at competitive bulk rates.',
    origin: 'Sindh & Punjab, Pakistan',
    image: CATEGORY_IMAGES.rice,
    imageAlt: 'Pakistani IRRI-9 non-Basmati long grain rice',
    availableOptions: ['White / Raw Rice', 'Sella / Parboiled Rice (where available)'],
    packagingOptions: ['25 kg / 40 kg / 50 kg PP woven or BOPP bags', 'Customized buyer branding'],
    applications: ['Bulk food distribution', 'Catering & hospitality', 'Emerging retail markets'],
    disclaimer: 'Confirm processing format and exact test parameters on quotation.',
    specs: standardRiceSpecs('IRRI-9 Non-Basmati'),
  },
  {
    slug: 'natural-white-sesame-seeds',
    name: 'Natural White Sesame Seeds',
    categoryId: 'sesame-seeds',
    categoryName: 'Sesame Seeds',
    tradeType: 'export',
    subGroup: 'Natural Grade',
    shortDescription: 'Un-hulled Pakistani white sesame seeds with intact outer skin for oil crushing, trade, and downstream processing.',
    longDescription:
      'Harvested from Pakistani agricultural belts, natural white sesame seeds retain their protective hull and natural aroma, serving conventional commodity buyers and further processors.',
    origin: 'Punjab & Sindh, Pakistan',
    image: CATEGORY_IMAGES.sesame,
    imageAlt: 'Natural white sesame seeds in matte ceramic bowl',
    applications: ['Oil extraction', 'Wholesale commodity trade', 'Further cleaning & hulling'],
    packagingOptions: ['25 kg / 50 kg PP woven or kraft paper bags', 'Jumbo bags upon request'],
    specs: [
      { label: 'Seed Appearance', value: 'Natural cream to off-white, un-hulled' },
      { label: 'Cleaning / Processing Method', value: 'Basic / farm-cleaned natural lot' },
      { label: 'Purity (%)', value: 'To be confirmed per crop sample', placeholder: 'e.g., Target purity %' },
      { label: 'Moisture (%)', value: 'To be confirmed per lab report', placeholder: 'e.g., Max %' },
      { label: 'Foreign Matter (%)', value: 'To be confirmed per contract', placeholder: 'e.g., Max %' },
      { label: 'Oil Content (%)', value: 'To be confirmed per lab test', placeholder: 'e.g., Indicative %' },
      { label: 'Packaging', value: '25 kg / 50 kg PP or kraft bags' },
    ],
  },
  {
    slug: 'machine-cleaned-white-sesame-seeds',
    name: 'Machine-Cleaned White Sesame Seeds',
    categoryId: 'sesame-seeds',
    categoryName: 'Sesame Seeds',
    tradeType: 'export',
    subGroup: 'Machine-Cleaned',
    shortDescription: 'Mechanically sieved and aspirated white sesame seeds prepared for food-grade wholesale supply.',
    longDescription:
      'Passed through mechanical cleaning, destoning, and aspiration equipment to reduce dust and extraneous material while keeping the natural seed hull intact.',
    origin: 'Punjab & Sindh, Pakistan',
    image: CATEGORY_IMAGES.sesame,
    imageAlt: 'Machine-cleaned white sesame seeds',
    applications: ['Bulk food trade', 'Roasting & snacks', 'Oil pressing'],
    packagingOptions: ['25 kg / 50 kg PP woven, jute, or multi-wall kraft bags'],
    specs: [
      { label: 'Seed Appearance', value: 'Uniform natural white / cream seeds' },
      { label: 'Cleaning / Processing Method', value: 'Mechanical sieving, destoning & aspiration' },
      { label: 'Purity (%)', value: 'To be confirmed per specification', placeholder: 'e.g., Target purity %' },
      { label: 'Moisture (%)', value: 'To be confirmed per lab test', placeholder: 'e.g., Max %' },
      { label: 'Foreign Matter (%)', value: 'To be confirmed per contract', placeholder: 'e.g., Max %' },
      { label: 'Oil Content (%)', value: 'To be confirmed per lab test', placeholder: 'e.g., Indicative %' },
      { label: 'Packaging', value: '25 kg / 50 kg export bags' },
    ],
  },
  {
    slug: 'sortex-white-sesame-seeds',
    name: 'Sortex White Sesame Seeds',
    categoryId: 'sesame-seeds',
    categoryName: 'Sesame Seeds',
    tradeType: 'export',
    subGroup: 'Sortex-Cleaned',
    shortDescription: 'Optical color-sorted white sesame seeds delivering high visual uniformity for bakery and export markets.',
    longDescription:
      'Following mechanical cleaning, optical Sortex machines remove discolored or off-grade seeds to meet strict visual and purity demands of international buyers.',
    origin: 'Punjab & Sindh, Pakistan',
    image: CATEGORY_IMAGES.sesame,
    imageAlt: 'Sortex-cleaned white sesame seeds in ceramic bowl',
    applications: ['Bakery toppings & buns', 'Spice & seasoning blends', 'Snack foods & retail packs'],
    packagingOptions: ['25 kg / 50 kg multi-wall kraft paper or PP bags', 'Private label packs'],
    specs: [
      { label: 'Seed Appearance', value: 'Bright, visually uniform un-hulled white seeds' },
      { label: 'Cleaning / Processing Method', value: 'Machine-cleaned + optical Sortex color sorting' },
      { label: 'Purity (%)', value: 'To be confirmed per lab certificate', placeholder: 'e.g., Target purity %' },
      { label: 'Moisture (%)', value: 'To be confirmed per lab certificate', placeholder: 'e.g., Max %' },
      { label: 'Foreign Matter (%)', value: 'To be confirmed per specification', placeholder: 'e.g., Max %' },
      { label: 'Oil Content (%)', value: 'To be confirmed per lab test', placeholder: 'e.g., Indicative %' },
      { label: 'Packaging', value: '25 kg / 50 kg kraft paper or PP bags' },
    ],
  },
  {
    slug: 'hulled-white-sesame-seeds',
    name: 'Hulled White Sesame Seeds',
    categoryId: 'sesame-seeds',
    categoryName: 'Sesame Seeds',
    tradeType: 'export',
    subGroup: 'Hulled Grade',
    shortDescription: 'Pure pearly white dehulled sesame seeds prepared for tahini, confectionery, halva, and premium baking.',
    longDescription:
      'With the outer hull carefully removed and dried, hulled white sesame seeds offer delicate flavor, clean white appearance, and smooth texture for premium food processing.',
    origin: 'Pakistan (Processed Supply)',
    image: CATEGORY_IMAGES.sesame,
    imageAlt: 'Hulled pure white sesame seeds',
    applications: ['Tahini & hummus production', 'Halva & confectionery', 'Premium breads & pastries'],
    packagingOptions: ['25 kg vacuum or multi-wall kraft bags', 'Customized export cartons'],
    specs: [
      { label: 'Seed Appearance', value: 'Bright pearly white, outer hull removed' },
      { label: 'Cleaning / Processing Method', value: 'Hulling, drying & optical sorting' },
      { label: 'Purity (%)', value: 'To be confirmed per buyer spec & COA', placeholder: 'e.g., Target purity %' },
      { label: 'Moisture (%)', value: 'To be confirmed per lab report', placeholder: 'e.g., Max %' },
      { label: 'Foreign Matter (%)', value: 'To be confirmed per contract', placeholder: 'e.g., Max %' },
      { label: 'Oil Content (%)', value: 'To be confirmed per lab test', placeholder: 'e.g., Indicative %' },
      { label: 'Packaging', value: '25 kg kraft / PP / vacuum export bags' },
    ],
  },
  {
    slug: 'natural-black-sesame-seeds',
    name: 'Natural Black Sesame Seeds',
    categoryId: 'sesame-seeds',
    categoryName: 'Sesame Seeds',
    tradeType: 'export',
    subGroup: 'Black Sesame',
    shortDescription: 'Un-hulled glossy black sesame seeds with rich nutty flavor for culinary, bakery, and specialty markets.',
    longDescription:
      'Naturally dark-hulled sesame seeds selected for specialty Asian cuisine, artisanal baking, confectionery garnishes, and specialty retail packs.',
    origin: 'Pakistan',
    image: CATEGORY_IMAGES.sesame,
    imageAlt: 'Natural black sesame seeds in ceramic tasting bowl',
    applications: ['Artisanal bakery & garnish', 'Asian culinary preparations', 'Confectionery & spice mixes'],
    packagingOptions: ['25 kg / 50 kg PP or kraft paper bags', 'Retail private-label pouches'],
    specs: [
      { label: 'Seed Appearance', value: 'Natural dark black glossy un-hulled seeds' },
      { label: 'Cleaning / Processing Method', value: 'Cleaned natural or Sortex (per requirement)' },
      { label: 'Purity (%)', value: 'To be confirmed per sample & COA', placeholder: 'e.g., Target purity %' },
      { label: 'Moisture (%)', value: 'To be confirmed per lab report', placeholder: 'e.g., Max %' },
      { label: 'Foreign Matter (%)', value: 'To be confirmed per specification', placeholder: 'e.g., Max %' },
      { label: 'Oil Content (%)', value: 'To be confirmed per lab test', placeholder: 'e.g., Indicative %' },
      { label: 'Packaging', value: '25 kg / 50 kg export bags or custom packs' },
    ],
  },
  {
    slug: 'dehydrated-onion-powder',
    name: 'Dehydrated Onion Powder',
    categoryId: 'dehydrated-onion',
    categoryName: 'Dehydrated Onion Products',
    tradeType: 'export',
    subGroup: 'Powders & Ingredients',
    shortDescription: 'Finely milled white, red, or toasted onion powder (indicative 80–120 mesh) for seasoning and food processing.',
    longDescription:
      'Prepared from dried onion slices milled into free-flowing powder for seamless blending in dry seasonings, sauces, snacks, ready-to-eat meals, and retail spice packs.',
    origin: 'Pakistan (Processed Supply)',
    image: CATEGORY_IMAGES.onion,
    imageAlt: 'Fine dehydrated onion powder in minimalist porcelain bowl',
    availableOptions: ['White Onion Powder', 'Red Onion Powder', 'Toasted Onion Powder (where available)', 'Pure or anti-caking agent option (where applicable)'],
    applications: ['Seasoning mixes & spice rubs', 'Soups, sauces & marinades', 'Snacks & processed foods', 'Private-label retail jars'],
    packagingOptions: ['14 kg / 20 kg / 25 kg cartons with poly liner', 'Bulk export bags', 'Private-label retail packaging'],
    shelfLifeNote: 'Indicative 18–24 months (subject to supplier confirmation and cool, dry sealed storage).',
    specs: [
      { label: 'Variants', value: 'White, Red, and Toasted (subject to availability)' },
      { label: 'Indicative Mesh', value: '80–120 mesh (editable per buyer requirement)', placeholder: 'e.g., 80–120 mesh' },
      { label: 'Indicative Moisture', value: 'Max 5% (confirm per supplier spec)', placeholder: 'e.g., Max 5%' },
      { label: 'Formulation Option', value: 'Pure onion or anti-caking agent (where applicable)' },
      { label: 'Color & Texture', value: 'Cream to off-white/red/toasted fine free-flowing powder' },
      { label: 'Shelf Life', value: 'Indicative 18–24 months — confirm with supplier COA' },
      { label: 'Packaging', value: 'Poly-lined cartons / bulk bags / private label' },
    ],
  },
  {
    slug: 'dehydrated-onion-flakes',
    name: 'Dehydrated Onion Flakes',
    categoryId: 'dehydrated-onion',
    categoryName: 'Dehydrated Onion Products',
    tradeType: 'export',
    subGroup: 'Flakes & Cuts',
    shortDescription: 'Kibbled white, red, pink, and yellow dehydrated onion flakes (indicative 8–20 mm) for soups and catering.',
    longDescription:
      'Air-dried onion slices preserving crisp structure and natural aroma upon rehydration, widely used in soups, noodles, canned products, and food service.',
    origin: 'Pakistan (Processed Supply)',
    image: CATEGORY_IMAGES.onion,
    imageAlt: 'Golden-ivory dehydrated onion flakes in white dish',
    availableOptions: ['White Onion Flakes', 'Red Onion Flakes', 'Pink Onion Flakes', 'Yellow Onion Flakes (where available)'],
    applications: ['Soups & broths', 'Seasoning mixes', 'Instant noodles', 'Canned foods & catering'],
    packagingOptions: ['14 kg / 20 kg / 25 kg poly-lined cartons', 'Bulk sacks', 'Customized retail pouches'],
    shelfLifeNote: 'Indicative 18–24 months only where confirmed by the relevant supplier specification.',
    specs: [
      { label: 'Variants', value: 'White, Red, Pink, and Yellow (where available)' },
      { label: 'Indicative Cut Size', value: '8–20 mm (editable per buyer requirement)', placeholder: 'e.g., 8–20 mm' },
      { label: 'Indicative Moisture', value: 'Max 6% (confirm per supplier spec)', placeholder: 'e.g., Max 6%' },
      { label: 'Processing', value: 'Cleaned, sliced, dehydrated & sorted' },
      { label: 'Texture', value: 'Crisp, dry kibbled flakes' },
      { label: 'Shelf Life', value: 'Indicative 18–24 months — verify per batch COA' },
      { label: 'Packaging', value: 'Poly-lined cartons or customized packaging' },
    ],
  },
  {
    slug: 'dehydrated-onion-granules',
    name: 'Dehydrated Onion Granules',
    categoryId: 'dehydrated-onion',
    categoryName: 'Dehydrated Onion Products',
    tradeType: 'export',
    subGroup: 'Granulated Cuts',
    shortDescription: 'Uniform granulated dried onion delivering controlled flavor dispersion in dry blends and prepared foods.',
    longDescription:
      'Coarser than powder yet finer than minced cuts, dehydrated onion granules provide consistent flowability and balanced rehydration for commercial kitchens and dry-mix formulators.',
    origin: 'Pakistan (Processed Supply)',
    image: CATEGORY_IMAGES.onion,
    imageAlt: 'Dehydrated onion granules in ceramic bowl',
    applications: ['Dry spice blends', 'Bakery toppings', 'Meat processing & sausages', 'Food service shakers'],
    packagingOptions: ['20 kg / 25 kg cartons with inner liner', 'Customized private-label containers'],
    specs: [
      { label: 'Cut / Mesh Size', value: 'To be confirmed per buyer specification', placeholder: 'e.g., 40–80 mesh' },
      { label: 'Moisture (%)', value: 'To be confirmed per supplier COA', placeholder: 'e.g., Max %' },
      { label: 'Color', value: 'White / cream / red / toasted (as available)' },
      { label: 'Shelf Life', value: 'Confirm with supplier specification' },
      { label: 'Packaging', value: 'Poly-lined export cartons / private label' },
    ],
  },
  {
    slug: 'chopped-and-minced-onion',
    name: 'Chopped and Minced Onion',
    categoryId: 'dehydrated-onion',
    categoryName: 'Dehydrated Onion Products',
    tradeType: 'export',
    subGroup: 'Chopped & Minced',
    shortDescription: 'Uniformly chopped and minced dried onion cuts for sauces, salads, gravies, and ready-meal manufacturing.',
    longDescription:
      'Carefully sized chopped and minced dehydrated onion pieces providing convenient prep-free texture and reliable flavor across industrial and catering applications.',
    origin: 'Pakistan (Processed Supply)',
    image: CATEGORY_IMAGES.onion,
    imageAlt: 'Minced and chopped dried onion pieces',
    applications: ['Sauces & dressings', 'Ready meals & curries', 'Canned soups', 'Catering supply'],
    packagingOptions: ['14 kg / 20 kg / 25 kg poly-lined cartons', 'Bulk food-grade sacks'],
    specs: [
      { label: 'Available Cuts', value: 'Chopped & Minced (specify mm target)', placeholder: 'e.g., 1–3mm / 3–5mm' },
      { label: 'Moisture (%)', value: 'To be confirmed per supplier COA' },
      { label: 'Color', value: 'White, pink, or red (subject to availability)' },
      { label: 'Shelf Life', value: 'Confirm with supplier specification' },
      { label: 'Packaging', value: 'Poly-lined export cartons / customized bags' },
    ],
  },
  {
    slug: 'crispy-fried-onions',
    name: 'Crispy Fried Onions',
    categoryId: 'dehydrated-onion',
    categoryName: 'Dehydrated Onion Products',
    tradeType: 'export',
    subGroup: 'Fried Onion',
    shortDescription: 'Golden crispy fried onion flakes prepared for biryani garnishes, snacks, catering, and retail packaging.',
    longDescription:
      'Sliced fresh onions fried to a crisp golden finish and drained for convenient topping use across hospitality kitchens, meal kits, and packaged food brands.',
    origin: 'Pakistan (Processed Supply)',
    image: CATEGORY_IMAGES.onion,
    imageAlt: 'Crispy golden dried onion flakes for food service',
    applications: ['Biryani & rice garnishes', 'Instant noodles & meal kits', 'Burgers, salads & catering', 'Retail pouches'],
    packagingOptions: ['Foil-lined export cartons', 'Resealable retail pouches', 'Private-label tubs'],
    specs: [
      { label: 'Texture & Color', value: 'Crispy golden-brown fried flakes' },
      { label: 'Frying Oil / Coating', value: 'Confirm oil type and coating spec per supplier' },
      { label: 'Moisture (%)', value: 'To be confirmed per batch COA' },
      { label: 'Packaging', value: 'Barrier foil pouches / lined export cartons' },
      { label: 'Shelf Life', value: 'Confirm with supplier specification' },
    ],
  },
  {
    slug: 'retail-seasoning-blends',
    name: 'Retail Seasoning Blends',
    categoryId: 'dehydrated-onion',
    categoryName: 'Dehydrated Onion Products',
    tradeType: 'export',
    subGroup: 'Custom Blends',
    shortDescription: 'Customized onion-based dry seasoning blends formulated and packed for private-label retail and food service.',
    longDescription:
      'Tailored dry seasoning mixes combining dehydrated onion variants with herbs and spices according to buyer formulation, flavor profile, and destination labeling rules.',
    origin: 'Pakistan (Processed Supply)',
    image: CATEGORY_IMAGES.onion,
    imageAlt: 'Dehydrated onion seasoning ingredients in porcelain dishes',
    applications: ['Private-label retail spice aisles', 'Snack flavor dusting', 'Food-service kitchen blends'],
    packagingOptions: ['Retail sachets, pouches & shaker jars', 'Bulk food-service liners & cartons'],
    specs: [
      { label: 'Formulation', value: 'Custom recipe per buyer brief & approval' },
      { label: 'Base Ingredients', value: 'Dehydrated onion cuts/powder & agreed spices' },
      { label: 'Moisture (%)', value: 'To be confirmed per approved formula spec' },
      { label: 'Private Labeling', value: 'Artwork, jar/pouch format & carton branding available' },
    ],
  },
  {
    slug: 'moringa-leaf-powder',
    name: 'Moringa Leaf Powder',
    categoryId: 'moringa-products',
    categoryName: 'Moringa Products',
    tradeType: 'export',
    subGroup: 'Leaf Powder',
    shortDescription: 'Finely milled dried Moringa oleifera leaf powder offered in bulk and private-label wellness packaging.',
    longDescription:
      'Derived from carefully harvested and shade/controlled-dried Moringa oleifera leaves grown in Pakistan, finely milled for beverage mixes, smoothies, nutraceuticals, and retail jars.',
    origin: 'Punjab & Southern Plains, Pakistan',
    image: CATEGORY_IMAGES.moringa,
    imageAlt: 'Deep green Moringa oleifera leaf powder in stone bowl',
    applications: ['Nutritional supplements', 'Smoothie & superfood blends', 'Functional beverages', 'Private-label retail'],
    packagingOptions: ['Bulk foil-lined bags (10 kg / 20 kg / 25 kg)', 'Stand-up retail pouches', 'Private-label jars'],
    storageInfo: 'Store sealed in a cool, dry place away from direct sunlight and moisture.',
    shelfLifeNote: 'Verified per supplier COA and barrier packaging specification.',
    specs: [
      { label: 'Botanical Origin', value: 'Moringa oleifera' },
      { label: 'Processing Method', value: 'Washed, dried & finely milled leaves' },
      { label: 'Mesh Size', value: 'To be confirmed per buyer spec', placeholder: 'e.g., 80–100 mesh' },
      { label: 'Moisture (%)', value: 'To be confirmed per lab report' },
      { label: 'Color & Aroma', value: 'Natural olive-green, mild earthy herbal note' },
      { label: 'Certifications', value: 'Unclaimed until confirmed via third-party audit/certificate' },
    ],
  },
  {
    slug: 'moringa-capsules',
    name: 'Moringa Capsules',
    categoryId: 'moringa-products',
    categoryName: 'Moringa Products',
    tradeType: 'export',
    subGroup: 'Capsules',
    shortDescription: 'Encapsulated moringa leaf powder supplied for private-label supplement brands and distributors.',
    longDescription:
      'Convenient encapsulated format filled with dried moringa leaf powder, coordinated in bulk bottle or blister packaging tailored to destination supplement labeling requirements.',
    origin: 'Pakistan (Processed Supply)',
    image: CATEGORY_IMAGES.moringa,
    imageAlt: 'Natural moringa botanical ingredients for capsule manufacturing',
    applications: ['Dietary supplement retail', 'Private-label wellness brands', 'Specialty distribution'],
    packagingOptions: ['HDPE/amber bottles (custom counts)', 'Bulk unlabelled master packs', 'Private-label cartons'],
    storageInfo: 'Keep tightly closed in cool, dry storage below excess humidity.',
    shelfLifeNote: 'Confirmed by contract manufacturer and stability documentation.',
    specs: [
      { label: 'Botanical Origin', value: 'Moringa oleifera leaf powder' },
      { label: 'Capsule Shell', value: 'Vegetarian or gelatin (specify per market requirement)' },
      { label: 'Fill Weight', value: 'Customizable per SKU (specify mg)' },
      { label: 'Regulatory Note', value: 'Buyer responsible for verifying destination supplement import rules' },
    ],
  },
  {
    slug: 'moringa-seed-oil',
    name: 'Moringa Seed Oil',
    categoryId: 'moringa-products',
    categoryName: 'Moringa Products',
    tradeType: 'export',
    subGroup: 'Botanical Oil',
    shortDescription: 'Golden Moringa oleifera seed oil pressed for cosmetic formulation, personal care, and specialty supply.',
    longDescription:
      'Light golden oil extracted from moringa seeds, widely sought after by cosmetic formulators, personal care brands, and botanical ingredient importers.',
    origin: 'Pakistan (Processed Supply)',
    image: CATEGORY_IMAGES.moringa,
    imageAlt: 'Golden moringa seed oil in glass dropper bottle with seeds',
    applications: ['Cosmetic & skincare formulations', 'Hair care blends', 'Botanical retail dropper bottles'],
    packagingOptions: ['Bulk jerry cans / drums', 'Glass dropper bottles (private label)', 'Amber protective containers'],
    storageInfo: 'Store sealed in cool, dark conditions away from heat sources.',
    shelfLifeNote: 'Verified per supplier specification and peroxide value testing where required.',
    specs: [
      { label: 'Botanical Origin', value: 'Moringa oleifera seeds' },
      { label: 'Processing Method', value: 'Cold-pressed or filtered (confirm per supplier grade)' },
      { label: 'Appearance', value: 'Pale to warm golden liquid oil' },
      { label: 'Lab Testing', value: 'COA & quality metrics arranged upon buyer request' },
    ],
  },
  {
    slug: 'moringa-leaf-tea',
    name: 'Moringa Leaf Tea',
    categoryId: 'moringa-products',
    categoryName: 'Moringa Products',
    tradeType: 'export',
    subGroup: 'Herbal Tea',
    shortDescription: 'Dried cut moringa leaves offered as loose-leaf herbal tea or packed tea bags with private labeling.',
    longDescription:
      'Cleanly sorted and dried Moringa oleifera leaf cuts prepared for herbal tea blenders, hospitality menus, and wellness retail collections.',
    origin: 'Pakistan',
    image: CATEGORY_IMAGES.moringa,
    imageAlt: 'Dried natural moringa leaves prepared for herbal infusion tea',
    applications: ['Herbal tea retail', 'Infusion blending', 'Hospitality & wellness menus'],
    packagingOptions: ['Bulk food-grade tea sacks', 'Loose-leaf retail pouches', 'Private-label tea bags & boxes'],
    storageInfo: 'Store in airtight moisture-barrier packaging away from strong odors.',
    shelfLifeNote: 'Subject to supplier confirmation and storage conditions.',
    specs: [
      { label: 'Botanical Origin', value: 'Moringa oleifera dried leaf cut' },
      { label: 'Format Options', value: 'Loose leaf cut or tea-bag cut (custom blends available)' },
      { label: 'Moisture (%)', value: 'To be confirmed per supplier specification' },
      { label: 'Packaging', value: 'Bulk sacks, foil pouches, or private-label tea boxes' },
    ],
  },
];

export const IMPORT_PRODUCTS: ProductVariety[] = [
  {
    slug: 'black-pepper',
    name: 'Black Pepper',
    categoryId: 'imported-spices',
    categoryName: 'Imported Spices',
    tradeType: 'import',
    subGroup: 'Whole Spices',
    shortDescription: 'Whole black pepper sourced internationally in grades and origins aligned to Pakistan market demand.',
    longDescription:
      'Globe Meld Enterprises coordinates imports of whole black pepper (Piper nigrum) across varied grades, density specs, and approved origin countries subject to seasonal availability.',
    origin: 'Origin editable per shipment (subject to availability)',
    imageAlt: 'Whole black pepper botanical specimen — Piper nigrum',
    availableOptions: ['Whole Black Pepper', 'Multiple density & cleaning grades (subject to availability)'],
    packagingOptions: ['25 kg / 50 kg PP woven or jute export bags', 'Custom buyer packaging'],
    applications: ['Pakistan spice wholesalers', 'Food & seasoning manufacturers', 'Retail packing houses'],
    specs: [
      { label: 'Botanical Name', value: 'Piper nigrum' },
      { label: 'Form', value: 'Whole Black Pepper' },
      { label: 'Country of Origin', value: 'Editable / confirmed per shipment offer', placeholder: 'e.g., Specify preferred origin' },
      { label: 'Available Grades', value: 'Multiple grades subject to harvest availability' },
      { label: 'Size / Quality', value: 'Bulk density, moisture & cleaning grade confirmed on offer' },
      { label: 'Packaging', value: '25 kg / 50 kg bags (subject to origin pack)' },
    ],
  },
  {
    slug: 'green-cardamom',
    name: 'Green Cardamom',
    categoryId: 'imported-spices',
    categoryName: 'Imported Spices',
    tradeType: 'import',
    subGroup: 'Whole Spices',
    shortDescription: 'Aromatic small green cardamom sourced in assorted pod sizes and color grades for Pakistan’s spice trade.',
    longDescription:
      'Selected small green cardamom (Elettaria cardamomum) imported to meet the requirements of wholesalers, spice blenders, confectionery producers, and food distributors across Pakistan.',
    origin: 'Origin editable per shipment (subject to availability)',
    imageAlt: 'Small green cardamom botanical specimen — Elettaria cardamomum',
    availableOptions: ['Small Green Cardamom', 'Assorted pod diameters & color grades'],
    packagingOptions: ['5 kg / 10 kg inner cartons inside master export boxes', 'Moisture-barrier bags'],
    applications: ['Tea & beverage blenders', 'Culinary spice trade', 'Confectionery & bakery'],
    specs: [
      { label: 'Botanical Name', value: 'Elettaria cardamomum' },
      { label: 'Form', value: 'Small Green Cardamom (Whole Pods)' },
      { label: 'Country of Origin', value: 'Editable / confirmed per shipment offer', placeholder: 'e.g., Specify preferred origin' },
      { label: 'Available Grades', value: 'Size/color grades subject to seasonal availability' },
      { label: 'Size / Quality', value: 'Pod mm diameter & moisture confirmed pre-contract' },
      { label: 'Packaging', value: 'Cartons / moisture-protected export packs' },
    ],
  },
  {
    slug: 'cloves',
    name: 'Cloves',
    categoryId: 'imported-spices',
    categoryName: 'Imported Spices',
    tradeType: 'import',
    subGroup: 'Whole Spices',
    shortDescription: 'Whole dried cloves sourced internationally across grades and origins subject to market availability.',
    longDescription:
      'Whole aromatic cloves (Syzygium aromaticum) coordinated for Pakistan’s wholesale spice markets, food processors, and trade distributors seeking consistent sorting and moisture control.',
    origin: 'Origin editable per shipment (subject to availability)',
    imageAlt: 'Whole cloves botanical specimen — Syzygium aromaticum',
    availableOptions: ['Whole Cloves', 'Assorted hand-picked & standard grades'],
    packagingOptions: ['25 kg / 50 kg jute, PP, or carton export packs'],
    applications: ['Whole spice wholesale', 'Masala & seasoning blending', 'Food processing'],
    specs: [
      { label: 'Botanical Name', value: 'Syzygium aromaticum' },
      { label: 'Form', value: 'Whole Cloves' },
      { label: 'Country of Origin', value: 'Editable / confirmed per shipment offer', placeholder: 'e.g., Specify preferred origin' },
      { label: 'Available Grades', value: 'Different grades & origins subject to availability' },
      { label: 'Size / Quality', value: 'Moisture, stems/headless % & sorting confirmed on offer' },
      { label: 'Packaging', value: '25 kg / 50 kg export bags or cartons' },
    ],
  },
];

export const ALL_PRODUCTS: ProductVariety[] = [...EXPORT_PRODUCTS, ...IMPORT_PRODUCTS];

export function getProductBySlug(slug: string): ProductVariety | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categoryId: ExportCategoryId): ProductVariety[] {
  return EXPORT_PRODUCTS.filter((p) => p.categoryId === categoryId);
}
