export interface Product {
  name: string;
  category: string;
  subCategory?: string;
  slug: string;
  image: string;
  price: string | null;
  moq: string | null;
  specs: [string, string][];
  desc: string;
  id: string;
  hasRealImage: boolean;
  features?: string[];
}

export interface Category {
  name: string;
  count: number;
}

export interface DealInCategory {
  name: string;
  title: string;
  image: string;
  gradient: string;
  borderColor: string;
  count: number;
}

export interface Company {
  name: string;
  shortName: string;
  city: string;
  address: string;
  shortAddress: string;
  mapUrl: string;
  mapEmbedUrl: string;
  estd: number;
  tagline: string;
  phone: string;
  phoneLink: string;
  whatsapp: string;
  email: string;
  response: string;
  rating: number;
  totalRatings: number;
  gst: string;
  years: number;
}

export interface Factsheet {
  natureOfBusiness: string;
  additionalBusiness: string[];
  ceo: string;
  employees: string;
  gstRegYear: number;
  legalStatus: string;
  bankers: string[];
  paymentModes: string[];
  shipmentMode: string;
}

export interface InfrastructureItem {
  title: string;
  caption: string;
  category: string;
  model: string;
  manufacturer: string;
  specs: string;
  desc: string;
  img: string;
  webp?: string;
  width: number;
  height: number;
}

export interface VideoItem {
  id: string;
  title: string;
  desc: string;
  tag: string;
  badge: string;
  duration: string;
  src: string;
  highlights: string[];
}

export const products: Product[] = [
  {
    "name": "4 inch Stainless Steel Chipper Knife",
    "category": "Chipper Knives",
    "slug": "4-inch-stainless-steel-chipper-knife",
    "image": "/products/indiamart-2851585949630.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size",
        "4 Inch"
      ],
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Brand",
        "Own Brand"
      ],
      [
        "Hardness",
        "58-60 HRC"
      ],
      [
        "Usage/Application",
        "Wood Chipping & Industrial"
      ]
    ],
    "desc": "Genuine 4 inch stainless steel chipper knives manufactured by K.S.G. Tools in Coimbatore with high-precision ground edges for industrial wood chipping and timber yards.",
    "id": "2851585949630",
    "hasRealImage": true
  },
  {
    "name": "2 Slot Wood Chipper Knives",
    "category": "Chipper Knives",
    "slug": "2-slot-wood-chipper-knives",
    "image": "/products/indiamart-2850047399762.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Machine Type",
        "Wood Working Machine"
      ],
      [
        "Number of Slots",
        "2 Slots"
      ]
    ],
    "desc": "Precision 2-slot wood chipper knives providing secure bolt clamping and vibration-free chipping of hard timber, bamboo, and saw mill logs.",
    "id": "2850047399762",
    "hasRealImage": true
  },
  {
    "name": "Stainless Steel Chipper Knives",
    "category": "Chipper Knives",
    "slug": "stainless-steel-chipper-knives",
    "image": "/products/indiamart-2850047515930.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size (Length)",
        "17 mm"
      ],
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Corrosion Resistance",
        "High"
      ]
    ],
    "desc": "All-weather stainless steel chipper blades resisting sap acidity and corrosion. Delivers uniform wood chips with minimal sawdust generation.",
    "id": "2850047515930",
    "hasRealImage": true
  },
  {
    "name": "10 Inch Agriculture Chipper Knives",
    "category": "Chipper Knives",
    "slug": "10-inch-agriculture-chipper-knives",
    "image": "/products/indiamart-2850047488548.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Length",
        "10 Inch"
      ],
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Type",
        "Chipper Knives"
      ]
    ],
    "desc": "Heavy-duty 10-inch agricultural chipper blades designed for field shredders and tractor-driven chippers to process farm residues and woody brush.",
    "id": "2850047488548",
    "hasRealImage": true
  },
  {
    "name": "4 Inch Wood Chipper Knives",
    "category": "Chipper Knives",
    "slug": "4-inch-wood-chipper-knives",
    "image": "/products/indiamart-2850047534997.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size",
        "4 Inch"
      ],
      [
        "Application",
        "Wood Cutting"
      ],
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Usage/Application",
        "Industrial"
      ]
    ],
    "desc": "Compact 4-inch wood cutting chipper knives manufactured with 56-58 HRC hardness for consistent cutting performance.",
    "id": "2850047534997",
    "hasRealImage": true
  },
  {
    "name": "5 Inch Wood Chipper Knives",
    "category": "Chipper Knives",
    "slug": "5-inch-wood-chipper-knives",
    "image": "/products/indiamart-2850039862855.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size",
        "5 Inch"
      ],
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Type",
        "Chipper Blades"
      ],
      [
        "Color",
        "Silver"
      ]
    ],
    "desc": "High-grade 5-inch wood chipper cutting blades designed for high impact resistance in wood processing and sawmill operations.",
    "id": "2850039862855",
    "hasRealImage": true
  },
  {
    "name": "Garden Shredder Chipper Knives",
    "category": "Chipper Knives",
    "slug": "garden-shredder-chipper-knives",
    "image": "/products/indiamart-2850047574088.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Application",
        "Wood Cutting"
      ],
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Usage/Application",
        "Industrial & Garden Shredders"
      ]
    ],
    "desc": "Reversible garden shredder knives for pruning chippers and compost shredders. Tempered for shock resistance against tough twigs and roots.",
    "id": "2850047574088",
    "hasRealImage": true
  },
  {
    "name": "Wood Chipper Knives",
    "category": "Chipper Knives",
    "slug": "wood-chipper-knives",
    "image": "/products/indiamart-2850047389462.png",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Type",
        "Chipper Knives"
      ]
    ],
    "desc": "Heavy-duty industrial wood chipper knives built for uniform chipping and extended blade cutting cycles across all timber species.",
    "id": "2850047389462",
    "hasRealImage": true
  },
  {
    "name": "10 Inch Double Shaft Shredder Knives",
    "category": "Shredder Knives",
    "slug": "10-inch-double-shaft-shredder-knives",
    "image": "/products/indiamart-2850047594948.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size (Diameter)",
        "10 inch"
      ],
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Machine Compatibility",
        "Double Shaft Shredder"
      ]
    ],
    "desc": "10-inch diameter multi-hook rotary shredder knives for double shaft industrial shredders handling plastic, metal scrap, tires, and drums.",
    "id": "2850047594948",
    "hasRealImage": true
  },
  {
    "name": "Shredding Machine Knives & Blades",
    "category": "Shredder Knives",
    "slug": "shredding-machine-knives-and-blades",
    "image": "/products/indiamart-2851586119173.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size",
        "4 Inch"
      ],
      [
        "Shredding Capacity",
        "1500 kg/hr"
      ],
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Application",
        "Heavy Industrial Shredding"
      ]
    ],
    "desc": "Wear-resistant shredding machine knives and blades manufactured from vacuum heat-treated alloy steel for maximum throughput.",
    "id": "2851586119173",
    "hasRealImage": true
  },
  {
    "name": "Shredder Blade Manufacturer, For Industrial",
    "category": "Shredder Knives",
    "slug": "shredder-blade-manufacturer-industrial",
    "image": "/products/indiamart-2851586172133.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Shredding Capacity",
        "1-500 kg/hr"
      ],
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Automation Grade",
        "Automatic"
      ]
    ],
    "desc": "Custom industrial shredder blades manufactured in Coimbatore for plastic granulators, e-waste shredders, and solid waste processing.",
    "id": "2851586172133",
    "hasRealImage": true
  },
  {
    "name": "Mild Steel Shredder Blade",
    "category": "Shredder Knives",
    "slug": "mild-steel-shredder-blade",
    "image": "/products/indiamart-2851586264212.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Shredding Capacity",
        "500-1000 kg/hr"
      ],
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Brand",
        "Own brand"
      ]
    ],
    "desc": "Mild steel high-strength shredder blades built for heavy torque industrial shredding machines and recycling installations.",
    "id": "2851586264212",
    "hasRealImage": true
  },
  {
    "name": "Shredder Knives, For Industrial",
    "category": "Shredder Knives",
    "slug": "shredder-knives-for-industrial",
    "image": "/products/indiamart-2851586277597.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Shredding Capacity",
        "1-500 kg/hr"
      ],
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Automation Grade",
        "Automatic"
      ]
    ],
    "desc": "Heavy duty industrial shredder knives with precision ground teeth for efficient size reduction of polymers, textiles, and composite materials.",
    "id": "2851586277597",
    "hasRealImage": true
  },
  {
    "name": "8mm Agricultural Shredder Knives",
    "category": "Shredder Knives",
    "slug": "8mm-agricultural-shredder-knives",
    "image": "/products/indiamart-23048052933.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Usage/Application",
        "Agricultural Machine"
      ],
      [
        "Material",
        "Die Steel"
      ],
      [
        "Thickness",
        "8 mm"
      ]
    ],
    "desc": "8mm thick hardened die steel agricultural shredder knives for crop residue shredders, sugarcane trash choppers, and farm machinery.",
    "id": "23048052933",
    "hasRealImage": true
  },
  {
    "name": "8 Inch Double Shaft Shredder Knives",
    "category": "Shredder Knives",
    "slug": "8-inch-double-shaft-shredder-knives",
    "image": "/products/indiamart-2850047604433.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Shredding Machine Type",
        "Double Shaft"
      ],
      [
        "Size",
        "8 inch"
      ]
    ],
    "desc": "8-inch multi-claw double shaft shredder blades delivering high tearing forces for municipal waste, plastic drums, and e-waste.",
    "id": "2850047604433",
    "hasRealImage": true
  },
  {
    "name": "Chicken Cutting Shredder Knives",
    "category": "Shredder Knives",
    "slug": "chicken-cutting-shredder-knives",
    "image": "/products/indiamart-23048040255.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Usage/Application",
        "Chicken Cutting"
      ],
      [
        "Blade Material",
        "Die Steel"
      ],
      [
        "Thickness",
        "10 mm"
      ]
    ],
    "desc": "10mm precision poultry and meat processing cutting knives with surgical-grade sharpness and corrosion-resistant finish.",
    "id": "23048040255",
    "hasRealImage": true
  },
  {
    "name": "Plastic Shredder Knives, For Garage/Workshop",
    "category": "Shredder Knives",
    "slug": "plastic-shredder-knives-garage-workshop",
    "image": "/products/indiamart-2851586046655.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Shredding Capacity",
        "1-500 kg/hr"
      ],
      [
        "Brand",
        "Own Brand"
      ],
      [
        "Automation Grade",
        "Automatic"
      ]
    ],
    "desc": "Workshop grade plastic shredder knives engineered for compact recycling machines, 3D print scrap shredders, and garage workshops.",
    "id": "2851586046655",
    "hasRealImage": true
  },
  {
    "name": "Press Tool Die Manufacturer",
    "category": "Tools And Dies",
    "slug": "press-tool-die-manufacturer",
    "image": "/products/indiamart-2852735040912.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Material",
        "Aluminium / D2 Steel"
      ],
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Pattern Type",
        "Engraved Precision Tooling"
      ]
    ],
    "desc": "Custom engineered press tool dies for sheet metal stamping, punching, bending, and blanking. Manufactured using high-speed tool steel in Coimbatore.",
    "id": "2852735040912",
    "hasRealImage": true
  },
  {
    "name": "Plastic Moulding Dies",
    "category": "Tools And Dies",
    "slug": "plastic-moulding-dies",
    "image": "/products/indiamart-2852735041012.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Moulding Material",
        "PP"
      ],
      [
        "Material",
        "P 20 Mold Steel"
      ],
      [
        "Shape",
        "Rectangular"
      ]
    ],
    "desc": "High precision plastic injection moulding dies with mirror polish cavity finish for automotive, electrical, and consumer goods manufacturing.",
    "id": "2852735041012",
    "hasRealImage": true
  },
  {
    "name": "Indian Knives Wood Chipper Knives",
    "category": "Tools And Dies",
    "slug": "indian-knives-wood-chipper-knives",
    "image": "/products/indiamart-2851585911888.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size",
        "5 Inch"
      ],
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Brand",
        "Own Brand"
      ]
    ],
    "desc": "Heavy-duty 5-inch chipper knives manufactured to Indian industrial standards for high-capacity wood reduction.",
    "id": "2851585911888",
    "hasRealImage": true
  },
  {
    "name": "Aluminium Pattern Works",
    "category": "Tools And Dies",
    "slug": "aluminium-pattern-works",
    "image": "/products/indiamart-2852735041212.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Usage/Application",
        "Industrial Foundry"
      ],
      [
        "Material",
        "Aluminium"
      ],
      [
        "Color",
        "Silver"
      ]
    ],
    "desc": "Custom CNC machined aluminium patterns and core boxes for sand casting foundries with accurate draft angles and shrinkage allowances.",
    "id": "2852735041212",
    "hasRealImage": true
  },
  {
    "name": "Rubber Moulding",
    "category": "Tools And Dies",
    "slug": "rubber-moulding",
    "image": "/products/indiamart-2852735041155.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Mould Height",
        "100 mm"
      ],
      [
        "Mould Material",
        "Stainless Steel"
      ],
      [
        "Material",
        "Rubber Moulding"
      ]
    ],
    "desc": "Compression and transfer rubber moulding dies for manufacturing O-rings, oil seals, automotive gaskets, and vibration dampeners.",
    "id": "2852735041155",
    "hasRealImage": true
  },
  {
    "name": "Press And Die Casting Moulds",
    "category": "Tools And Dies",
    "slug": "press-and-die-casting-moulds",
    "image": "/products/indiamart-2852735041497.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Casting Material",
        "Aluminium"
      ],
      [
        "Material",
        "P 20 Mold Steel"
      ],
      [
        "Color",
        "Silver"
      ]
    ],
    "desc": "Precision pressure die casting and press tooling moulds engineered for high thermal conductivity and extended production life.",
    "id": "2852735041497",
    "hasRealImage": true
  },
  {
    "name": "Die Sets",
    "category": "Tools And Dies",
    "slug": "die-sets",
    "image": "/products/indiamart-2854402968997.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Usage/Application",
        "Sheet Metal & Press Work"
      ],
      [
        "Material",
        "High Carbon Die Steel"
      ],
      [
        "Precision",
        "High Accuracy Tolerance"
      ]
    ],
    "desc": "Standard and custom pillar die sets with hardened guide pillars and bronze bushes for precision press tooling alignment.",
    "id": "2854402968997",
    "hasRealImage": true
  },
  {
    "name": "Pattern Dies",
    "category": "Tools And Dies",
    "slug": "pattern-dies",
    "image": "/products/indiamart-2854402928630.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Die Type",
        "Foundry Pattern Die"
      ],
      [
        "Material",
        "Tool Steel & Aluminium"
      ],
      [
        "Application",
        "Foundry Casting Patterns"
      ]
    ],
    "desc": "Foundry pattern dies designed for high-repeatability casting moulds in automotive and pump manufacturing industries.",
    "id": "2854402928630",
    "subCategory": "Moulding Dies",
    "hasRealImage": true
  },
  {
    "name": "Cnc Turret Punch Press Tool",
    "category": "Tools And Dies",
    "slug": "cnc-turret-punch-press-tool",
    "image": "/products/indiamart-2854402927397.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Die Type",
        "CNC Turret Punch"
      ],
      [
        "Material",
        "D2 / High Speed Tool Steel"
      ],
      [
        "Application",
        "Punching & Blanking"
      ]
    ],
    "desc": "Precision ground CNC turret punches and dies compatible with thick and thin turret machines for sheet metal fabrication.",
    "id": "2854402927397",
    "subCategory": "Press Tools",
    "hasRealImage": true
  },
  {
    "name": "Progressive Die Tools",
    "category": "Tools And Dies",
    "slug": "progressive-die-tools",
    "image": "/products/indiamart-2854402927430.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Die Type",
        "Progressive Stamping Die"
      ],
      [
        "Material",
        "D2 High Carbon Steel"
      ],
      [
        "Application",
        "High Volume Stamping"
      ]
    ],
    "desc": "Multi-stage progressive stamping dies designed to blank, pierce, bend, and form complex sheet metal components in a single press cycle.",
    "id": "2854402927430",
    "subCategory": "Press Tools",
    "hasRealImage": true
  },
  {
    "name": "Automotive Steel Die Pattern",
    "category": "Tools And Dies",
    "slug": "automotive-steel-die-pattern",
    "image": "/products/indiamart-2854402928497.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Die Type",
        "Automotive Forming Die"
      ],
      [
        "Material",
        "Alloy Steel"
      ],
      [
        "Application",
        "Automotive Component Pressing"
      ]
    ],
    "desc": "Heavy-duty automotive steel dies manufactured with tight dimensional tolerances for chassis and body panel press work.",
    "id": "2854402928497",
    "subCategory": "Press Tools",
    "hasRealImage": true
  },
  {
    "name": "Precision Moulds & Dies",
    "category": "Tools And Dies",
    "slug": "precision-moulds-and-dies",
    "image": "/products/indiamart-2854402959433.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Mould Type",
        "Precision Injection Mould"
      ],
      [
        "Material",
        "P20 Tool Steel"
      ],
      [
        "Application",
        "Plastic & Polymer Moulding"
      ]
    ],
    "desc": "High precision moulds and dies crafted for optical, medical, and high-tolerance electronic polymer components.",
    "id": "2854402959433",
    "subCategory": "Plastic Moulding Die",
    "hasRealImage": true
  },
  {
    "name": "Automotive Dies",
    "category": "Tools And Dies",
    "slug": "automotive-dies",
    "image": "/products/indiamart-2854402949297.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Application",
        "Automotive Pressing & Blanking"
      ],
      [
        "Material",
        "Hardened Alloy Steel"
      ]
    ],
    "desc": "Specialized automotive forming dies built to withstand high cycle fatigue in Tier-1 automotive parts production.",
    "id": "2854402949297",
    "subCategory": "Plastic Moulding Die",
    "hasRealImage": true
  },
  {
    "name": "Metal Shredder Machine",
    "category": "Shredding Machine",
    "slug": "metal-shredder-machine",
    "image": "/products/indiamart-2850479907955.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Capacity",
        "5000 kg/hr"
      ],
      [
        "Shredding Capacity",
        "500-1000 kg/hr"
      ],
      [
        "Shredding Machine Type",
        "Single Shaft"
      ]
    ],
    "desc": "High torque metal shredder machine designed to shred aluminium profiles, tin cans, light scrap, and turnings with low noise and high energy efficiency.",
    "id": "2850479907955",
    "subCategory": "Shredder Machine",
    "hasRealImage": true
  },
  {
    "name": "Mild Steel Shredder Cutter, For Industrial",
    "category": "Shredding Machine",
    "slug": "mild-steel-shredder-cutter-industrial",
    "image": "/products/indiamart-2851586301355.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Brand",
        "Own Brand"
      ],
      [
        "Automation Grade",
        "Automatic"
      ]
    ],
    "desc": "Automatic mild steel industrial shredder cutters configured for continuous shredding operations in manufacturing plants.",
    "id": "2851586301355",
    "subCategory": "Shredder Machine",
    "hasRealImage": true
  },
  {
    "name": "Double Shaft Automatic Shredding Machine",
    "category": "Shredding Machine",
    "slug": "double-shaft-automatic-shredding-machine",
    "image": "/products/shredder-double-shaft.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Machine Type",
        "Double Shaft Automatic Shredder"
      ],
      [
        "Motor Power",
        "15 HP / 30 HP Dual Motors"
      ],
      [
        "Application",
        "Industrial Waste, Rubber, Plastic & Wood"
      ]
    ],
    "desc": "Heavy-duty double shaft automatic shredder with dual counter-rotating shafts for tearing bulky solid waste, drums, tires, and wood.",
    "id": "2854590833588",
    "hasRealImage": true
  },
  {
    "name": "Agricultural Shredder Machine In Coimbatore",
    "category": "Shredding Machine",
    "slug": "agricultural-shredder-machine-in-coimbatore",
    "image": "/products/shredder-auto-machine.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Application",
        "Farm Waste, Coconut Fronds & Biomass"
      ],
      [
        "Capacity",
        "1000-2000 kg/hr"
      ],
      [
        "Drive",
        "Tractor PTO / Electric Motor"
      ]
    ],
    "desc": "Field-tested agricultural shredder machine manufactured in Coimbatore for shredding coconut fronds, maize stalks, and cotton stalks into compost.",
    "id": "2854590839788",
    "hasRealImage": true
  },
  {
    "name": "Mild Steel Coconut Husk Shredder Machine",
    "category": "Shredding Machine",
    "slug": "mild-steel-coconut-husk-shredder-machine",
    "image": "/products/shredder-coconut-husk.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Material",
        "Mild Steel Heavy Body"
      ],
      [
        "Application",
        "Coir & Coconut Husk Processing"
      ],
      [
        "Output",
        "Coir Fibre and Husk Pith"
      ]
    ],
    "desc": "Specialized coconut husk shredder machine breaking down green and dry coconut husks for coir fibre extraction and coir pith production.",
    "id": "2854590838955",
    "hasRealImage": true
  },
  {
    "name": "Shredder Machine Blade, For Industrial",
    "category": "Grinder Blades",
    "slug": "shredder-machine-blade-industrial",
    "image": "/products/indiamart-2851585980433.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size",
        "4 Inch"
      ],
      [
        "Shredding Capacity",
        "2000 kg/hr"
      ],
      [
        "Material",
        "Stainless Steel"
      ]
    ],
    "desc": "High capacity 4-inch shredder machine blades capable of continuous processing up to 2000 kg/hr in industrial grinding setups.",
    "id": "2851585980433",
    "hasRealImage": true
  },
  {
    "name": "Stainless Steel Grinder Blades",
    "category": "Grinder Blades",
    "slug": "stainless-steel-grinder-blades",
    "image": "/products/indiamart-2850047409355.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size (Length)",
        "8 inch"
      ],
      [
        "Usage",
        "Metal Grinding"
      ],
      [
        "Material",
        "Stainless Steel"
      ]
    ],
    "desc": "8-inch stainless steel industrial grinder blades designed for rigorous metal grinding, recycling crushers, and abrasive material reduction.",
    "id": "2850047409355",
    "hasRealImage": true
  },
  {
    "name": "Plastic Grinder Crusher Blade",
    "category": "Grinder Blades",
    "slug": "plastic-grinder-crusher-blade",
    "image": "/products/indiamart-2850039868588.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size (Length)",
        "4 inch"
      ],
      [
        "Usage",
        "Plastic Grinding"
      ],
      [
        "Material",
        "Stainless Steel"
      ]
    ],
    "desc": "4-inch plastic grinder crusher blades manufactured from high chromium alloy steel for pulverizing plastics, polymers, and PVC runners.",
    "id": "2850039868588",
    "hasRealImage": true
  },
  {
    "name": "Plastic Recycling Granulator Blade",
    "category": "Granulator Blades",
    "slug": "plastic-recycling-granulator-blade",
    "image": "/products/indiamart-2850047382797.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size (Length)",
        "5 inch"
      ],
      [
        "Usage",
        "For Plastic Granules"
      ],
      [
        "Material",
        "Stainless Steel"
      ]
    ],
    "desc": "Precision 5-inch rotor and bed blades for plastic recycling granulators, converting rejected mouldings into uniform granules.",
    "id": "2850047382797",
    "hasRealImage": true
  },
  {
    "name": "5 Inch Plastic Granulator Blades",
    "category": "Granulator Blades",
    "slug": "5-inch-plastic-granulator-blades",
    "image": "/products/indiamart-2850039861455.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size (Length)",
        "5 inch"
      ],
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Usage",
        "For Plastic Granules"
      ]
    ],
    "desc": "5-inch plastic granulator blades with precision ground cutting angles to minimize dust formation and power consumption.",
    "id": "2850039861455",
    "hasRealImage": true
  },
  {
    "name": "10 Inch Plastic Granulator Blades",
    "category": "Granulator Blades",
    "slug": "10-inch-plastic-granulator-blades",
    "image": "/products/indiamart-2850039856933.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size (Length)",
        "10 inch"
      ],
      [
        "Usage",
        "For Plastic Granules"
      ],
      [
        "Material",
        "Stainless Steel"
      ]
    ],
    "desc": "10-inch heavy-duty granulator rotor and stator blades designed for centralized granulators handling bottles, lumps, and pipes.",
    "id": "2850039856933",
    "hasRealImage": true
  },
  {
    "name": "Vmc Job Work With Material with 4 axis",
    "category": "VMC Machine Job Work",
    "slug": "vmc-job-work-with-material-with-4-axis",
    "image": "/products/indiamart-2852735040848.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Material Selection",
        "Aluminum"
      ],
      [
        "Country of Origin",
        "Made in India"
      ],
      [
        "Axis",
        "4-Axis VMC Machining Center"
      ]
    ],
    "desc": "Comprehensive 4-axis VMC machining center job work including raw material procurement, CNC milling, precision boring, and tapping.",
    "id": "2852735040848",
    "subCategory": "Vmc Machine Job Work",
    "hasRealImage": true
  },
  {
    "name": "Vmc Milling Machine Job Work",
    "category": "VMC Machine Job Work",
    "slug": "vmc-milling-machine-job-work",
    "image": "/products/indiamart-2853043337488.jpeg",
    "price": null,
    "moq": "1 Hour",
    "specs": [
      [
        "Workpiece Material",
        "Steel / Cast Iron / Aluminium"
      ],
      [
        "MADE IN",
        "INDIA"
      ],
      [
        "Service Unit",
        "Per Hour Machining"
      ]
    ],
    "desc": "Hourly based precision VMC milling machine job work for tooling components, fixture plates, precision dies, and prototype parts.",
    "id": "2853043337488",
    "subCategory": "Vmc Machine Job Work",
    "hasRealImage": true
  },
  {
    "name": "Steel Crusher Blade, For Industrial",
    "category": "Chaff Cutter Blades",
    "slug": "steel-crusher-blade-industrial",
    "image": "/products/indiamart-2851586220048.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size",
        "4 Inch"
      ],
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Machine Type",
        "Metal Working Machine"
      ]
    ],
    "desc": "Heavy-duty steel crusher and cutting blades for industrial shredding and agricultural fodder processing machines.",
    "id": "2851586220048",
    "hasRealImage": true
  },
  {
    "name": "Rectangular Chaff Cutter Blade",
    "category": "Chaff Cutter Blades",
    "slug": "rectangular-chaff-cutter-blade",
    "image": "/products/indiamart-2850039864888.jpeg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Size (Length)",
        "15 mm"
      ],
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Color",
        "Silver"
      ]
    ],
    "desc": "Precision rectangular chaff cutter blades crafted from high carbon steel for fast fodder chopping and silage preparation.",
    "id": "2850039864888",
    "hasRealImage": true
  },
  {
    "name": "Match Plate Pattern",
    "category": "Tools And Dies",
    "subCategory": "Aluminium Pattern",
    "slug": "match-plate-pattern",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Match Plate Pattern",
    "id": "2854483766288",
    "hasRealImage": false
  },
  {
    "name": "Automotive Die Casting",
    "category": "Tools And Dies",
    "subCategory": "Die Casting",
    "slug": "automotive-die-casting",
    "image": "/products/indiamart-2854402942591.jpg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Automotive Die Casting",
    "id": "2854402942591",
    "hasRealImage": true
  },
  {
    "name": "Aluminum Pressure Die Casting",
    "category": "Tools And Dies",
    "subCategory": "Die Casting",
    "slug": "aluminum-pressure-die-casting",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Aluminum Pressure Die Casting",
    "id": "2854483926197",
    "hasRealImage": false
  },
  {
    "name": "4 Way Junction Box Aluminium Die Casting",
    "category": "Tools And Dies",
    "subCategory": "Die Casting",
    "slug": "4-way-junction-box-aluminium-die-casting",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "4 Way Junction Box Aluminium Die Casting",
    "id": "2854483944573",
    "hasRealImage": false
  },
  {
    "name": "Cnc Turrent Jewellery Dies",
    "category": "Tools And Dies",
    "subCategory": "Engraving Dies",
    "slug": "cnc-turrent-jewellery-dies",
    "image": "/products/indiamart-2854402927648.jpg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Cnc Turrent Jewellery Dies",
    "id": "2854402927648",
    "hasRealImage": true
  },
  {
    "name": "2d & 3d Cnc Steel Engraving Die Mould",
    "category": "Tools And Dies",
    "subCategory": "Engraving Dies",
    "slug": "2d-and-3d-cnc-steel-engraving-die-mould",
    "image": "/products/indiamart-2854402928255.jpg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "2d & 3d Cnc Steel Engraving Die Mould",
    "id": "2854402928255",
    "hasRealImage": true
  },
  {
    "name": "Granulator Machine",
    "category": "Shredding Machine",
    "subCategory": "Granulator Machine",
    "slug": "granulator-machine",
    "image": "/products/indiamart-2850479928673.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Type of Machine",
        "Metal Granulator Machine"
      ],
      [
        "Type of Grinding Machine",
        "CNC Grinding Machine"
      ],
      [
        "Grinding Material",
        "Metal"
      ],
      [
        "Automation Grade",
        "Automatic"
      ],
      [
        "I Deal In",
        "New Only"
      ]
    ],
    "desc": "KSG Tools is dealing in best quality of materials and product to getthe customers foe long term and based on the customer requirement everything is done.",
    "id": "2850479928673",
    "hasRealImage": true
  },
  {
    "name": "Pipe Die Set",
    "category": "Tools And Dies",
    "subCategory": "Hand Tools",
    "slug": "pipe-die-set",
    "image": "/products/indiamart-2854402928088.jpg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Pipe Die Set",
    "id": "2854402928088",
    "hasRealImage": true
  },
  {
    "name": "Tap Die Set",
    "category": "Tools And Dies",
    "subCategory": "Hand Tools",
    "slug": "tap-die-set",
    "image": "/products/indiamart-2854402928155.jpg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Tap Die Set",
    "id": "2854402928155",
    "hasRealImage": true
  },
  {
    "name": "Drilling Jig And Fixture",
    "category": "VMC Machine Job Work",
    "subCategory": "Jig Fixture",
    "slug": "drilling-jig-and-fixture",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Drilling Jig And Fixture",
    "id": "2854483766312",
    "hasRealImage": false
  },
  {
    "name": "Egg Tray Plastic Injection Moulding Die",
    "category": "Tools And Dies",
    "subCategory": "Moulding Dies",
    "slug": "egg-tray-plastic-injection-moulding-die",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Egg Tray Plastic Injection Moulding Die",
    "id": "2854483958955",
    "hasRealImage": false
  },
  {
    "name": "Moulding Patterns",
    "category": "Tools And Dies",
    "subCategory": "Moulding Dies",
    "slug": "moulding-patterns",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Moulding Patterns",
    "id": "2854483766073",
    "hasRealImage": false
  },
  {
    "name": "Injection Blow Moulding Die",
    "category": "Tools And Dies",
    "subCategory": "Moulding Dies",
    "slug": "injection-blow-moulding-die",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Injection Blow Moulding Die",
    "id": "2854483765930",
    "hasRealImage": false
  },
  {
    "name": "Cavity Mould Base Plastic Moulds",
    "category": "Tools And Dies",
    "subCategory": "Moulding Dies",
    "slug": "cavity-mould-base-plastic-moulds",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Cavity Mould Base Plastic Moulds",
    "id": "2854483766855",
    "hasRealImage": false
  },
  {
    "name": "Multi Cavity Injection Moulds",
    "category": "Tools And Dies",
    "subCategory": "Moulding Dies",
    "slug": "multi-cavity-injection-moulds",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Multi Cavity Injection Moulds",
    "id": "2854483797948",
    "hasRealImage": false
  },
  {
    "name": "Bottle Cap Mold",
    "category": "Tools And Dies",
    "subCategory": "Moulding Dies",
    "slug": "bottle-cap-mold",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Bottle Cap Mold",
    "id": "2854483916248",
    "hasRealImage": false
  },
  {
    "name": "Plastic Bottle Cap Mould",
    "category": "Tools And Dies",
    "subCategory": "Moulding Dies",
    "slug": "plastic-bottle-cap-mould",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Plastic Bottle Cap Mould",
    "id": "2854483922691",
    "hasRealImage": false
  },
  {
    "name": "Metal Dies Pattern",
    "category": "Tools And Dies",
    "subCategory": "Pattern Works",
    "slug": "metal-dies-pattern",
    "image": "/products/indiamart-2854402928797.jpg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Metal Dies Pattern",
    "id": "2854402928797",
    "hasRealImage": true
  },
  {
    "name": "Aluminium Casting Pattern",
    "category": "Tools And Dies",
    "subCategory": "Pattern Works",
    "slug": "aluminium-casting-pattern",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Aluminium Casting Pattern",
    "id": "2854483766148",
    "hasRealImage": false
  },
  {
    "name": "Rubber Moulding Die",
    "category": "Tools And Dies",
    "subCategory": "Plastic Moulding Die",
    "slug": "rubber-moulding-die",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Rubber Moulding Die",
    "id": "2854483765873",
    "hasRealImage": false
  },
  {
    "name": "Plastic Injection Mold Die",
    "category": "Tools And Dies",
    "subCategory": "Plastic Moulding Die",
    "slug": "plastic-injection-mold-die",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Plastic Injection Mold Die",
    "id": "2854483765673",
    "hasRealImage": false
  },
  {
    "name": "Cnc Turrent Metal Dies",
    "category": "Tools And Dies",
    "subCategory": "Press Tools",
    "slug": "cnc-turrent-metal-dies",
    "image": "/products/indiamart-2854402927762.jpg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Cnc Turrent Metal Dies",
    "id": "2854402927762",
    "hasRealImage": true
  },
  {
    "name": "Industrial Sheet Metal Dies",
    "category": "Tools And Dies",
    "subCategory": "Sheet Metal Die",
    "slug": "industrial-sheet-metal-dies",
    "image": "/products/indiamart-2854402927948.jpg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Industrial Sheet Metal Dies",
    "id": "2854402927948",
    "hasRealImage": true
  },
  {
    "name": "Automotive Sheet Metal Dies",
    "category": "Tools And Dies",
    "subCategory": "Sheet Metal Die",
    "slug": "automotive-sheet-metal-dies",
    "image": "/products/indiamart-2854402927897.jpg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Automotive Sheet Metal Dies",
    "id": "2854402927897",
    "hasRealImage": true
  },
  {
    "name": "Steel Die Pattern",
    "category": "Tools And Dies",
    "subCategory": "Sheet Metal Die",
    "slug": "steel-die-pattern",
    "image": "/products/indiamart-2854402928562.jpg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "steel die pattern",
    "id": "2854402928562",
    "hasRealImage": true
  },
  {
    "name": "Plastic Shredder Knives, For Garage/Workshop",
    "category": "Shredder Knives",
    "slug": "plastic-shredder-knives-for-garage-workshop",
    "image": "/products/indiamart-2851586341233.jpeg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Shredding Capacity",
        "1-500 kg/hr"
      ],
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Brand",
        "Own Brand"
      ],
      [
        "Automation Grade",
        "Automatic"
      ]
    ],
    "desc": "Dual shaft shredder machine blades used for shredding of any sort of organic and inorganic waste.",
    "id": "2851586341233",
    "hasRealImage": true
  },
  {
    "name": "Tyre Shredders",
    "category": "Shredding Machine",
    "subCategory": "Shredder Machine",
    "slug": "tyre-shredders",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Number of Motors",
        "2"
      ],
      [
        "Shredding Machine Type",
        "Single Shaft"
      ],
      [
        "Automation Grade",
        "Semi-Automatic"
      ],
      [
        "Condition",
        "New"
      ],
      [
        "Country of Origin",
        "Made in India"
      ]
    ],
    "desc": "KSG Tools is dealing in best quality of materials and product to getthe customers foe long term and based on the customer requirement everything is done.",
    "id": "2850479915688",
    "hasRealImage": false
  },
  {
    "name": "5 HP Compact Shredding Machine, For Industrial",
    "category": "Shredding Machine",
    "slug": "5-hp-compact-shredding-machine-for-industrial",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "5 HP Compact Shredding Machine, For Industrial",
    "id": "2854590835848",
    "hasRealImage": false
  },
  {
    "name": "Industrial Shredders In Coimbatore",
    "category": "Shredding Machine",
    "slug": "industrial-shredders-in-coimbatore",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Industrial Shredders In Coimbatore",
    "id": "2854590831412",
    "hasRealImage": false
  },
  {
    "name": "Industrial Plastic Shredder Machine",
    "category": "Shredding Machine",
    "slug": "industrial-plastic-shredder-machine",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Industrial Plastic Shredder Machine",
    "id": "2854590830262",
    "hasRealImage": false
  },
  {
    "name": "Wood Shredding Machine",
    "category": "Shredding Machine",
    "slug": "wood-shredding-machine",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Wood Shredding Machine",
    "id": "2854590827062",
    "hasRealImage": false
  },
  {
    "name": "Paper Shredding Machine",
    "category": "Shredding Machine",
    "slug": "paper-shredding-machine",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Paper Shredding Machine",
    "id": "2854590823788",
    "hasRealImage": false
  },
  {
    "name": "Tool and die Insert",
    "category": "Tools And Dies",
    "slug": "tool-and-die-insert",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Tool and die Insert",
    "id": "2852735041355",
    "hasRealImage": false
  },
  {
    "name": "14 Inch Veneer Peeling Knife",
    "category": "Chipper Knives",
    "subCategory": "Veneer Peeling Knife",
    "slug": "14-inch-veneer-peeling-knife",
    "image": "/products/indiamart-2850047587733.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Warranty",
        "1 Year"
      ],
      [
        "Usage/Application",
        "Industrial"
      ],
      [
        "Size",
        "14 inch"
      ],
      [
        "Color",
        "Silver"
      ],
      [
        "Grade",
        "A"
      ],
      [
        "Type",
        "Veneer Peeling Knife"
      ],
      [
        "Material.",
        "Stainless Steel"
      ]
    ],
    "desc": "KSG Tools is dealing in best quality of materials and product to getthe customers foe long term and based on the customer requirement everything is done.",
    "id": "2850047587733",
    "hasRealImage": true
  },
  {
    "name": "4th Axis Vmc Machining Fixture",
    "category": "VMC Machine Job Work",
    "subCategory": "Vmc Fixture",
    "slug": "4th-axis-vmc-machining-fixture",
    "image": "/products/indiamart-2853043645948.png",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Material",
        "Stainless Steel"
      ],
      [
        "Country of Origin",
        "Made in India"
      ]
    ],
    "desc": "KSG Tools is dealing in best quality of materials and product to getthe customers foe long term and based on the customer requirement everything is done.",
    "id": "2853043645948",
    "hasRealImage": true
  },
  {
    "name": "CNC Holding Fixtures",
    "category": "VMC Machine Job Work",
    "subCategory": "Vmc Fixture",
    "slug": "cnc-holding-fixtures",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "CNC Holding Fixtures",
    "id": "2854483766430",
    "hasRealImage": false
  },
  {
    "name": "Cnc Holding Fixture",
    "category": "VMC Machine Job Work",
    "subCategory": "Vmc Fixture",
    "slug": "cnc-holding-fixture",
    "image": "/products/placeholder.svg",
    "price": null,
    "moq": null,
    "specs": [
      [
        "Usage/Application",
        "Industrial Manufacturing"
      ],
      [
        "Brand",
        "K.S.G. Tools"
      ],
      [
        "Location",
        "Coimbatore"
      ]
    ],
    "desc": "Cnc Holding Fixture",
    "id": "2854483766697",
    "hasRealImage": false
  },
  {
    "name": "Vmc Precision Machined Components",
    "category": "VMC Machine Job Work",
    "subCategory": "Vmc Job Work",
    "slug": "vmc-precision-machined-components",
    "image": "/products/indiamart-2853043613248.jpg",
    "price": null,
    "moq": "1 Piece",
    "specs": [
      [
        "Material",
        "Titanium"
      ],
      [
        "Product Type",
        "Moulds"
      ],
      [
        "Packaging Type",
        "Box"
      ],
      [
        "Surface Treatment",
        "Chromium"
      ],
      [
        "Country of Origin",
        "Made in India"
      ]
    ],
    "desc": "KSG Tools is dealing in best quality of materials and product to getthe customers foe long term and based on the customer requirement everything is done.",
    "id": "2853043613248",
    "hasRealImage": true
  }
];

export const categories: Category[] = [
  {
    "name": "Chipper Knives",
    "count": 9
  },
  {
    "name": "Shredder Knives",
    "count": 10
  },
  {
    "name": "Tools And Dies",
    "count": 37
  },
  {
    "name": "Shredding Machine",
    "count": 12
  },
  {
    "name": "Grinder Blades",
    "count": 3
  },
  {
    "name": "Granulator Blades",
    "count": 3
  },
  {
    "name": "VMC Machine Job Work",
    "count": 7
  },
  {
    "name": "Chaff Cutter Blades",
    "count": 2
  }
];

export const company: Company = {
  "name": "K.S.G. Tools",
  "shortName": "K.S.G Tools",
  "city": "Coimbatore",
  "address": "Ksg Tools, Prozone Mall, 4th St, Sivanandhapuram, Sivanadha Puram, Saravanampatti, Coimbatore, Tamil Nadu 641035",
  "shortAddress": "Sivanandhapuram, Saravanampatti, Coimbatore - 641035",
  "mapUrl": "https://www.google.com/maps/dir/?api=1&destination=11.0533174,76.9950886",
  "mapEmbedUrl": "https://maps.google.com/maps?q=11.0533174,76.9950886&t=&z=17&ie=UTF8&iwloc=&output=embed",
  "estd": 2009,
  "tagline": "Manufacturing, Sampling, Recycling Machine Spares, Shredded Blade, Wood Chipper Blades, Plastic Grinder Blades.",
  "phone": "+91 99447 44509",
  "phoneLink": "+919944744509",
  "whatsapp": "919944744509",
  "email": "ksgtools555@gmail.com",
  "response": "100%",
  "rating": 4.5,
  "totalRatings": 10,
  "gst": "33CEYPS0366D2Z6",
  "years": 16
};

export const factsheet: Factsheet = {
  "natureOfBusiness": "Manufacturer",
  "additionalBusiness": [
    "Wholesale Business",
    "Retail Business",
    "Factory / Manufacturing",
    "Recipient of Goods or Services",
    "Works Contract"
  ],
  "ceo": "K. Ganapathy",
  "employees": "Upto 10 People",
  "gstRegYear": 2017,
  "legalStatus": "Proprietorship",
  "bankers": [
    "Equitas Small Finance Bank Ltd",
    "Punjab National Bank"
  ],
  "paymentModes": [
    "Cash",
    "Credit Card",
    "Cheque",
    "DD",
    "Online",
    "Bank Transfer"
  ],
  "shipmentMode": "By Road"
};

export const infrastructure: InfrastructureItem[] = [
  {
    "title": "FEELER VMP-45A Vertical Machining Center",
    "caption": "FEELER VMP-45A Vertical Machining Center",
    "category": "VMC Machinery",
    "model": "FEELER VMP-45A",
    "manufacturer": "FEELER / Fair Friend Group (FFG)",
    "specs": "Table 1200x600mm | X: 1100mm, Y: 610mm, Z: 600mm | BT40 / 10,000 RPM Spindle | High-Rigidity Column",
    "desc": "Heavy-duty high-speed vertical machining center engineered for precision milling, die cavity profiling, and large component manufacturing with rigid box guideways.",
    "img": "/infrastructure/feeler-vmp-45a-machining-center.jpg",
    "webp": "/infrastructure/feeler-vmp-45a-machining-center.webp",
    "width": 1280,
    "height": 960
  },
  {
    "title": "FEELER VMP-40A CNC Vertical Machining Center",
    "caption": "FEELER VMP-40A CNC Vertical Machining Center",
    "category": "VMC Machinery",
    "model": "FEELER VMP-40A",
    "manufacturer": "FEELER / Fair Friend Group (FFG)",
    "specs": "Table 1150x520mm | X: 1020mm, Y: 520mm, Z: 505mm | 4th Axis Rotary Ready | High Torque BT40 Spindle",
    "desc": "Precision CNC machining center utilized for manufacturing precision components, dual-shaft shredder cutters, knife pockets, and 4th-axis indexing operations.",
    "img": "/infrastructure/feeler-vmp-40a-cnc-machine.jpg",
    "webp": "/infrastructure/feeler-vmp-40a-cnc-machine.webp",
    "width": 1280,
    "height": 960
  },
  {
    "title": "FEELER VMP-40A CNC Controller & Spindle Head",
    "caption": "FEELER VMP-40A CNC Controller & Spindle Head",
    "category": "Control & Spindle",
    "model": "VMP-40A Control Pendant",
    "manufacturer": "FEELER / FFG",
    "specs": "Multi-Axis CNC Control Pendant | Direct Spindle Coolant Delivery | Tooling Fixture Bed",
    "desc": "Detailed view of the digital CNC operator control pendant, programmable feed controls, spindle tooling interface, and multi-nozzle cutting fluid system.",
    "img": "/infrastructure/feeler-vmp-40a-controller-spindle.jpg",
    "webp": "/infrastructure/feeler-vmp-40a-controller-spindle.webp",
    "width": 1280,
    "height": 960
  },
  {
    "title": "High-Precision Machining Chamber & Clamping Fixture",
    "caption": "VMC Machining Chamber & Precision Fixture",
    "category": "Machining Setup",
    "model": "VMC Internal Work Envelope",
    "manufacturer": "FEELER Industrial VMC",
    "specs": "Precision Ground T-Slot Bed | Heavy Clamping Fixture | ATC Arm & Telescopic Stainless Bellows",
    "desc": "Interior machining chamber showcasing rigid workholding clamping, telescopic way covers, and automatic tool changer interface for vibration-free production.",
    "img": "/infrastructure/vmc-internal-machining-chamber.jpg",
    "webp": "/infrastructure/vmc-internal-machining-chamber.webp",
    "width": 1280,
    "height": 960
  },
  // {
  //   "title": "Precision CNC Tooling, Collet Chucks & Accessories",
  //   "caption": "Precision CNC Tooling Suite",
  //   "category": "Tooling & Fixtures",
  //   "model": "BT-40 / BT-50 Tooling Suite",
  //   "manufacturer": "Industrial Grade Tooling",
  //   "specs": "BT40 Tool Holders | ER Collet Chucks | Boring Heads | Heavy Modular Clamping Blocks",
  //   "desc": "Dedicated tooling workstation equipped with comprehensive BT40 toolholders, end mill adapters, precision collets, and clamping fixtures for versatile machining runs.",
  //   "img": "/infrastructure/cnc-tooling-holders-setup.jpg",
  //   "webp": "/infrastructure/cnc-tooling-holders-setup.webp",
  //   "width": 1280,
  //   "height": 960
  // },
  // {
  //   "title": "REXAN Rotary Screw Air Compressor",
  //   "caption": "REXAN Rotary Screw Air Compressor",
  //   "category": "Pneumatics & Power",
  //   "model": "REXAN Screw Compressor Series",
  //   "manufacturer": "REXAN Industrial Equipment",
  //   "specs": "Continuous Industrial Duty | Low-Noise Acoustic Enclosure | Microprocessor PLC Controller | CE Certified",
  //   "desc": "High-efficiency industrial rotary screw air compressor providing uninterrupted, pulsation-free compressed air for pneumatic workholding and machine tool operation.",
  //   "img": "/infrastructure/rexan-rotary-screw-compressor.jpg",
  //   "webp": "/infrastructure/rexan-rotary-screw-compressor.webp",
  //   "width": 1280,
  //   "height": 960
  // },
  {
    "title": "Air Receiver Storage Vessel & Refrigerated Air Dryer",
    "caption": "Industrial Air Receiver Station",
    "category": "Pneumatics & Power",
    "model": "Vertical Receiver & Air Dryer System",
    "manufacturer": "Industrial Pneumatics",
    "specs": "Vertical Pressure Vessel | Connected Refrigerated Dryer | Pressure Gauge & Safety Relief Valve",
    "desc": "Auxiliary compressed air treatment station ensuring moisture-free, regulated pneumatic supply to protect VMC pneumatic actuators and precision spindles.",
    "img": "/infrastructure/Air_Receiver.webp",
    "webp": "/infrastructure/Air_Receiver.webp",
    "width": 1280,
    "height": 960
  },
  {
    "title": "Vertical Turret Milling Machine with Digital Readout (DRO)",
    "caption": "Vertical Turret Milling Machine (DRO)",
    "category": "Conventional Machining",
    "model": "Knee-Type Turret Milling Machine",
    "manufacturer": "Industrial Precision Milling",
    "specs": "Multi-Axis Digital Readout (DRO) | Motorized X-Axis Power Table Feed | Heavy Duty Milling Vice",
    "desc": "Versatile vertical milling machine utilized for rapid squaring, keyway slotting, edge chamfering, and custom tool room operations with micrometer-level DRO accuracy.",
    "img": "/infrastructure/more-image.webp",
    "webp": "/infrastructure/more-image.webp",
    "width": 1280,
    "height": 960
  },
  {
    "title": "CAD/CAM Design & Programming Machining Station",
    "caption": "CAD/CAM Milling Programming Station",
    "category": "Engineering & Production",
    "model": "Shop Floor CAD/CAM Integration",
    "manufacturer": "KSG Tools Workshop",
    "specs": "Direct CNC Program Generation | Toolpath Simulation | Adjacent Turret Milling Unit",
    "desc": "Integrated manufacturing setup linking digital 2D/3D component design, CAM toolpath programming, and physical machining on the shop floor.",
    "img": "/infrastructure/background-workshop-image-add.webp",
    "webp": "/infrastructure/background-workshop-image-add.webp",
    "width": 1280,
    "height": 960
  },
  {
    "title": "Universal Tool & Cutter Grinding Machine",
    "caption": "Universal Tool & Cutter Grinder",
    "category": "Grinding & Finishing",
    "model": "Universal Tool & Cutter Grinder",
    "manufacturer": "Precision Grinding Machinery",
    "specs": "Universal Swivel Grinding Head | Workhead with Dividing Indexer | Fine Micrometer Infeed Controls",
    "desc": "Specialized grinding unit utilized for resharpening, bevel grinding, and precision edge finishing of industrial chipper knives, granulator blades, and milling cutters.",
    "img": "/infrastructure/universal-tool-cutter-grinding-machine.webp",
    "webp": "/infrastructure/universal-tool-cutter-grinding-machine.webp",
    "width": 1280,
    "height": 960
  },
  {
    "title": "Heavy-Duty 3-Phase Servo Voltage Stabilizer (415V)",
    "caption": "415V 3-Phase Servo Stabilizer",
    "category": "Electrical Infrastructure",
    "model": "Oil-Cooled 415V Servo Stabilizer",
    "manufacturer": "ABL Power Systems",
    "specs": "415 Volts 3-Phase Balanced Output | Heavy Transformer Oil Cooling Tank | Digital Monitoring Panel",
    "desc": "Dedicated heavy-duty industrial servo stabilizer ensuring constant, surge-free clean electrical supply to safeguard sensitive CNC drives and spindle electronics.",
    "img": "/infrastructure/heavy-duty-3-phase-servo-voltage-stabilizer-415v.webp",
    "webp": "/infrastructure/heavy-duty-3-phase-servo-voltage-stabilizer-415v.webp",
    "width": 960,
    "height": 1280
  },
  {
    "title": "2-Ton (2000 Kg) Heavy-Duty Hydraulic Material Stacker",
    "caption": "2-Ton Hydraulic Stacker Lifter",
    "category": "Material Handling",
    "model": "2000 Kgs Hydraulic Fork Stacker",
    "manufacturer": "Industrial Material Handling",
    "specs": "2000 Kg (2 Ton) Lifting Capacity | Dual Leaf Safety Lift Chains | Heavy Forged Fork Tines",
    "desc": "Robust hydraulic fork stacker utilized for safe loading, unloading, and staging of heavy raw steel billets, die blocks, and large tooling fixtures across machines.",
    "img": "/infrastructure/hydraulic-stacker-2000kg.jpg",
    "webp": "/infrastructure/hydraulic-stacker-2000kg.webp",
    "width": 960,
    "height": 1280
  }
];

export const videos: VideoItem[] = [
  {
    "id": "video-1",
    "title": "Double Shaft Shredder Machine Live Operation",
    "desc": "High-torque dual shaft industrial shredder tearing through tough materials with synchronized heavy-duty cutting teeth.",
    "tag": "Machine Demo",
    "badge": "Live Trial",
    "duration": "Live Demo",
    "src": "/videos/video-1.mp4",
    "highlights": [
      "Dual Synchronized Shafts",
      "High Torque Gearbox",
      "Continuous Shredding"
    ]
  },
  {
    "id": "video-2",
    "title": "D2 Shredder Knives & Precision Cutting Test",
    "desc": "Operational testing of precision-ground D2 alloy steel knives under heavy mechanical load with uniform output.",
    "tag": "Blade Performance",
    "badge": "Cutting Test",
    "duration": "Factory Test",
    "src": "/videos/video-2.mp4",
    "highlights": [
      "D2 / Die Steel Grade",
      "Wear-Resistant Edges",
      "Zero Blade Chipping"
    ]
  },
  {
    "id": "video-3",
    "title": "Workshop Blade Assembly & Inspection",
    "desc": "Assembly, shaft balancing, and tolerance checks inside our Coimbatore manufacturing unit before final delivery.",
    "tag": "Manufacturing",
    "badge": "Factory Tour",
    "duration": "Workshop",
    "src": "/videos/video-3.mp4",
    "highlights": [
      "Coimbatore Workshop",
      "Strict Tolerance Check",
      "Custom Tooth Profiles"
    ]
  }
];

export const whyUs: string[] = [
  "Experienced team of professionals",
  "Client-centric approach",
  "Direct manufacturer quote structure",
  "Timely delivery",
  "Qualitative range of product"
];

export const dealInCategories: DealInCategory[] = [
  {
    name: "Shredder Knives",
    title: "SHREDDER KNIVES",
    image: "/products/indiamart-2850047594948.jpeg",
    gradient: "linear-gradient(135deg, #101c2c 0%, #1e334d 100%)",
    borderColor: "rgba(242, 140, 40, 0.45)",
    count: 10
  },
  {
    name: "Chipper Knives",
    title: "CHIPPER KNIVES",
    image: "/products/indiamart-2851585949630.jpg",
    gradient: "linear-gradient(135deg, #132235 0%, #223752 100%)",
    borderColor: "rgba(242, 140, 40, 0.45)",
    count: 9
  },
  {
    name: "Tools And Dies",
    title: "TOOLS AND DIES",
    image: "/products/indiamart-2852735040912.jpeg",
    gradient: "linear-gradient(135deg, #17293e 0%, #243c5a 100%)",
    borderColor: "rgba(242, 140, 40, 0.45)",
    count: 37
  },
  {
    name: "Shredding Machine",
    title: "SHREDDING MACHINE",
    image: "/products/indiamart-2850479907955.jpg",
    gradient: "linear-gradient(135deg, #0e1724 0%, #1a2a40 100%)",
    borderColor: "rgba(242, 140, 40, 0.45)",
    count: 12
  },
  {
    name: "Grinder Blades",
    title: "GRINDER BLADES",
    image: "/products/indiamart-2851585980433.jpg",
    gradient: "linear-gradient(135deg, #112033 0%, #1f3550 100%)",
    borderColor: "rgba(242, 140, 40, 0.45)",
    count: 3
  },
  {
    name: "Granulator Blades",
    title: "GRANULATOR BLADES",
    image: "/products/indiamart-2850047382797.jpeg",
    gradient: "linear-gradient(135deg, #152539 0%, #233b58 100%)",
    borderColor: "rgba(242, 140, 40, 0.45)",
    count: 3
  },
  {
    name: "VMC Machine Job Work",
    title: "VMC MACHINE JOB WORK",
    image: "/products/indiamart-2852735040848.jpeg",
    gradient: "linear-gradient(135deg, #182b41 0%, #264060 100%)",
    borderColor: "rgba(242, 140, 40, 0.45)",
    count: 7
  },
  {
    name: "Chaff Cutter Blades",
    title: "CHAFF CUTTER BLADES",
    image: "/products/indiamart-2851586220048.jpeg",
    gradient: "linear-gradient(135deg, #101c2c 0%, #20344d 100%)",
    borderColor: "rgba(242, 140, 40, 0.45)",
    count: 2
  }
];

export const featuredSlugs = [
  "10-inch-double-shaft-shredder-knives",
  "4-inch-stainless-steel-chipper-knife",
  "metal-shredder-machine",
  "press-tool-die-manufacturer",
  "plastic-recycling-granulator-blade",
  "vmc-job-work-with-material-with-4-axis",
  "shredder-machine-blade-for-industrial",
  "steel-crusher-blade-for-industrial"
];
