export interface TradeDocItem {
  number: string;
  name: string;
  description: string;
  note?: string;
}

export interface IncotermItem {
  code: string;
  name: string;
  transportMode: 'Any Mode' | 'Sea & Inland Waterway';
  exportCustoms: 'Seller' | 'Buyer';
  mainFreight: 'Seller' | 'Buyer';
  insurance: 'Seller' | 'Optional / Buyer' | 'Buyer';
  importCustoms: 'Seller' | 'Buyer';
  riskTransfer: string;
  summary: string;
}

export interface StandardCard {
  code: string;
  title: string;
  description: string;
}

export const EXPORT_DOCUMENTATION: TradeDocItem[] = [
  { number: '01', name: 'Commercial Invoice', description: 'Primary financial document issued by the seller detailing goods, unit prices, total value, Incoterms, and payment terms.' },
  { number: '02', name: 'Packing List', description: 'Itemized breakdown of cartons, bags, pallets, net/gross weights, dimensions, and shipping marks for customs and handling.' },
  { number: '03', name: 'Certificate of Origin', description: 'Official document certifying the country where the exported commodity was grown, mined, or manufactured.' },
  { number: '04', name: 'Bill of Lading', description: 'Carrier transport contract and receipt of goods for ocean shipments; serves as key title and clearance documentation.' },
  { number: '05', name: 'Phytosanitary Certificate', description: 'Issued by plant protection authorities confirming agricultural exports meet destination phytosanitary health standards.' },
  { number: '06', name: 'Certificate of Analysis (COA)', description: 'Laboratory report verifying physical, chemical, or microbiological parameters agreed in the buyer contract.' },
  { number: '07', name: 'Fumigation Certificate', description: 'Confirms wooden packaging or commodity cargo underwent required pest-control treatment prior to export.', note: 'Where applicable' },
  { number: '08', name: 'Health Certificate', description: 'Attests that food products are safe and fit for human consumption according to destination authority rules.', note: 'Where applicable' },
  { number: '09', name: 'Weight Certificate', description: 'Independent or certified record of cargo net and gross weight verified at loading or weighbridge.' },
  { number: '10', name: 'Quality Inspection Report', description: 'Pre-shipment inspection findings prepared by an agreed surveyor covering grade, visual condition, and packing.' },
  { number: '11', name: 'Pesticide Residue Test Report', description: 'Specialized analytical testing confirming residue levels align with maximum residue limits (MRLs).', note: 'Where applicable' },
  { number: '12', name: 'Insurance Certificate', description: 'Evidence of marine cargo insurance coverage under CIF, CIP, or buyer-arranged transit policies.', note: 'Where applicable' },
];

export const IMPORT_DOCUMENTATION: TradeDocItem[] = [
  { number: '01', name: 'Commercial Invoice', description: 'Foreign supplier invoice establishing customs valuation, product description, and transaction terms.' },
  { number: '02', name: 'Packing List', description: 'Detailed cargo count, net/gross weights, and packaging structure for port examination and warehousing.' },
  { number: '03', name: 'Bill of Lading', description: 'Transport document required for shipping-line release order and import customs filing.' },
  { number: '04', name: 'Certificate of Origin', description: 'Establishes origin of imported commodities for regulatory checks and applicable tariff treatment.' },
  { number: '05', name: 'Import Permit / Registration', description: 'Prior authorizations or importer registrations mandated for regulated food or agricultural commodities.', note: 'Where required' },
  { number: '06', name: 'Phytosanitary Certificate', description: 'Origin plant health certificate required for importing whole spices, seeds, and botanical products.', note: 'Where applicable' },
  { number: '07', name: 'Fumigation Certificate', description: 'Proof of quarantine treatment from the exporting country when required by Pakistan plant quarantine rules.', note: 'Where applicable' },
  { number: '08', name: 'Health and Quality Certificates', description: 'Food safety or grading certificates verifying imported stock meets local consumption standards.', note: 'Where applicable' },
  { number: '09', name: 'Customs Declaration', description: 'Official Goods Declaration (GD) filed with customs authorities classifying HS codes, values, and cargo details.' },
  { number: '10', name: 'Duty and Tax Documentation', description: 'Assessment records and payment challans for applicable customs duties, sales tax, and regulatory levies.' },
];

export const INCOTERMS_2020: IncotermItem[] = [
  {
    code: 'EXW',
    name: 'Ex Works',
    transportMode: 'Any Mode',
    exportCustoms: 'Buyer',
    mainFreight: 'Buyer',
    insurance: 'Buyer',
    importCustoms: 'Buyer',
    riskTransfer: 'At seller premises when goods are made available',
    summary: 'Minimum seller obligation; buyer handles loading, export clearance, freight, insurance, and import clearance.',
  },
  {
    code: 'FCA',
    name: 'Free Carrier',
    transportMode: 'Any Mode',
    exportCustoms: 'Seller',
    mainFreight: 'Buyer',
    insurance: 'Buyer',
    importCustoms: 'Buyer',
    riskTransfer: 'When goods are handed to buyer’s nominated carrier',
    summary: 'Seller clears goods for export and delivers to the named carrier or place; buyer arranges main carriage.',
  },
  {
    code: 'FOB',
    name: 'Free On Board',
    transportMode: 'Sea & Inland Waterway',
    exportCustoms: 'Seller',
    mainFreight: 'Buyer',
    insurance: 'Buyer',
    importCustoms: 'Buyer',
    riskTransfer: 'Once goods are loaded on board the vessel at port of shipment',
    summary: 'Widely used in sea trade; seller clears export and loads onto vessel, buyer pays ocean freight and risk thereafter.',
  },
  {
    code: 'CFR',
    name: 'Cost and Freight',
    transportMode: 'Sea & Inland Waterway',
    exportCustoms: 'Seller',
    mainFreight: 'Seller',
    insurance: 'Buyer',
    importCustoms: 'Buyer',
    riskTransfer: 'Once goods are loaded on board at port of shipment',
    summary: 'Seller pays ocean freight to destination port, but risk transfers earlier upon loading at origin port.',
  },
  {
    code: 'CIF',
    name: 'Cost, Insurance and Freight',
    transportMode: 'Sea & Inland Waterway',
    exportCustoms: 'Seller',
    mainFreight: 'Seller',
    insurance: 'Seller',
    importCustoms: 'Buyer',
    riskTransfer: 'Once goods are loaded on board at port of shipment',
    summary: 'Like CFR, plus seller procures minimum marine insurance coverage for the buyer’s transit risk.',
  },
  {
    code: 'CPT',
    name: 'Carriage Paid To',
    transportMode: 'Any Mode',
    exportCustoms: 'Seller',
    mainFreight: 'Seller',
    insurance: 'Buyer',
    importCustoms: 'Buyer',
    riskTransfer: 'When goods are delivered to the first carrier',
    summary: 'Seller pays freight to named destination across any transport mode; risk passes at handover to first carrier.',
  },
  {
    code: 'CIP',
    name: 'Carriage and Insurance Paid To',
    transportMode: 'Any Mode',
    exportCustoms: 'Seller',
    mainFreight: 'Seller',
    insurance: 'Seller',
    importCustoms: 'Buyer',
    riskTransfer: 'When goods are delivered to the first carrier',
    summary: 'Seller pays carriage and provides Institute Cargo Clauses (A) insurance coverage to the destination.',
  },
  {
    code: 'DAP',
    name: 'Delivered at Place',
    transportMode: 'Any Mode',
    exportCustoms: 'Seller',
    mainFreight: 'Seller',
    insurance: 'Optional / Buyer',
    importCustoms: 'Buyer',
    riskTransfer: 'At named destination, ready for unloading',
    summary: 'Seller bears transport costs and risk to destination place; buyer handles unloading and import duties.',
  },
  {
    code: 'DPU',
    name: 'Delivered at Place Unloaded',
    transportMode: 'Any Mode',
    exportCustoms: 'Seller',
    mainFreight: 'Seller',
    insurance: 'Optional / Buyer',
    importCustoms: 'Buyer',
    riskTransfer: 'After goods are unloaded at the named destination',
    summary: 'The only Incoterm requiring the seller to unload goods at destination; buyer clears import customs.',
  },
  {
    code: 'DDP',
    name: 'Delivered Duty Paid',
    transportMode: 'Any Mode',
    exportCustoms: 'Seller',
    mainFreight: 'Seller',
    insurance: 'Optional / Buyer',
    importCustoms: 'Seller',
    riskTransfer: 'At named destination cleared for import, ready to unload',
    summary: 'Maximum seller obligation including export clearance, freight, import clearance, duties, and taxes.',
  },
];

export const QUALITY_STANDARDS: StandardCard[] = [
  { code: 'ISO 9001', title: 'Quality Management System', description: 'International framework focused on consistent process control, documentation, and continuous improvement.' },
  { code: 'ISO 22000', title: 'Food Safety Management', description: 'Integrates food safety management principles across supply chain participants from handling to delivery.' },
  { code: 'HACCP', title: 'Hazard Analysis & Critical Control Points', description: 'Preventive food safety approach identifying biological, chemical, and physical risks during processing.' },
  { code: 'Halal', title: 'Halal Certification', description: 'Confirms compliance with Islamic dietary preparation requirements, frequently requested in Muslim-majority markets.' },
  { code: 'FDA', title: 'FDA Registration', description: 'Facility registration requirement for food exporters shipping covered products into the United States.' },
  { code: 'USDA Organic', title: 'USDA Organic Standard', description: 'United States organic production and handling standard for eligible agricultural commodities.' },
  { code: 'EU Organic', title: 'EU Organic Standard', description: 'European Union certification framework governing organic farming, processing, and labeling compliance.' },
  { code: 'SGS', title: 'SGS Inspection', description: 'Independent third-party inspection, quantity verification, sampling, and pre-shipment testing services.' },
  { code: 'BV', title: 'Bureau Veritas Inspection', description: 'Recognized global inspection and verification partner for cargo conformity and loading supervision.' },
  { code: 'Lab Testing', title: 'Laboratory Testing', description: 'Analytical verification of moisture, purity, aflatoxins, heavy metals, pesticide residues, or microbiology.' },
];

export const PAKISTAN_EXPORT_PROCESS = [
  { step: '01', title: 'Buyer Inquiry', detail: 'Buyer submits product type, target grade, quantity, packaging, and destination port.' },
  { step: '02', title: 'Product & Market Requirement Assessment', detail: 'Review technical specifications, labeling rules, and import documentation needs.' },
  { step: '03', title: 'Quotation and Trade Terms', detail: 'Issue price indication, Incoterms 2020 basis, validity, and payment method.' },
  { step: '04', title: 'Supplier Sourcing', detail: 'Coordinate supply from verified processors, mills, or regional producers.' },
  { step: '05', title: 'Sample and Quality Approval', detail: 'Share physical samples or lab specifications for buyer review and sign-off.' },
  { step: '06', title: 'Purchase Contract', detail: 'Confirm formal contract / proforma invoice with agreed tolerances and schedule.' },
  { step: '07', title: 'Packaging and Inspection', detail: 'Execute packing, private labeling, and optional third-party inspection.' },
  { step: '08', title: 'Export Documentation', detail: 'Prepare commercial invoice, packing list, origin, phytosanitary, and COA documents.' },
  { step: '09', title: 'Customs Clearance', detail: 'Complete Pakistan customs Goods Declaration and port loading formalities.' },
  { step: '10', title: 'Shipment', detail: 'Container loading, vessel departure, and issuance of Bill of Lading.' },
  { step: '11', title: 'Delivery and Follow-up', detail: 'Dispatch final documents for buyer clearance and coordinate post-arrival feedback.' },
];

export const PAKISTAN_IMPORT_PROCESS = [
  { step: '01', title: 'Product Selection', detail: 'Define target spice/commodity variety, grade, size, and domestic demand volume.' },
  { step: '02', title: 'International Supplier Identification', detail: 'Shortlist exporters across eligible international origin markets.' },
  { step: '03', title: 'Supplier Verification', detail: 'Assess credentials, documentation capability, and supply reliability.' },
  { step: '04', title: 'Price Negotiation', detail: 'Compare landed cost across Incoterms, freight, packing, and grade.' },
  { step: '05', title: 'Proforma Invoice', detail: 'Lock product specifications, shipment window, port of discharge, and terms.' },
  { step: '06', title: 'Payment Arrangements', detail: 'Establish compliant banking instruments or agreed trade settlement channels.' },
  { step: '07', title: 'Import Documentation', detail: 'Obtain origin, phytosanitary, fumigation, invoice, packing list, and B/L.' },
  { step: '08', title: 'Shipment', detail: 'Monitor vessel transit and pre-alert clearing agents ahead of arrival.' },
  { step: '09', title: 'Customs Clearance in Pakistan', detail: 'File Goods Declaration, inspections, quarantine release, and duties/taxes.' },
  { step: '10', title: 'Local Delivery', detail: 'Transport cleared cargo from port to inland warehouse or buyer facility.' },
];

export const INTELLIGENCE_CATEGORIES = [
  'All Categories',
  'Global Trade Insights',
  'Import & Export Intelligence',
  'Agricultural Commodity Markets',
  'International Market Analysis',
  'Commodity Price Trends',
  'Export Regulations',
  'International Business Opportunities',
  'Trade Documentation Updates',
] as const;
