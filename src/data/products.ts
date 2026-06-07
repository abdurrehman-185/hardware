import type { Product } from "@/types";
import { brands } from "./brands";
import { categories } from "./categories";

const namesByCategory: Record<string, string[]> = {
  "power-tools": ["Cordless Drill Driver", "Impact Driver Kit", "Circular Saw", "Angle Grinder", "Jigsaw", "Rotary Hammer", "Orbital Sander"],
  "hand-tools": ["Claw Hammer", "Screwdriver Set", "Adjustable Wrench", "Tape Measure", "Spirit Level", "Pliers Set", "Utility Knife"],
  "paint-decorating": ["Interior Wall Paint", "Primer Sealer", "Roller Kit", "Angled Brush Set", "Painter Tape", "Drop Cloth", "Paint Tray Pack"],
  plumbing: ["PVC Pipe Bundle", "Compression Fitting Kit", "Ball Valve", "Drain Trap", "Pipe Wrench", "Thread Seal Tape", "Faucet Repair Kit"],
  electrical: ["Copper Wire Roll", "GFCI Outlet", "LED Work Light", "Circuit Breaker", "Conduit Pack", "Junction Box", "Extension Lead"],
  "building-materials": ["Portland Cement Bag", "Drywall Panel", "Plywood Sheet", "Insulation Roll", "Concrete Block", "Stud Timber Pack", "Roofing Felt"],
  "fasteners-fixings": ["Deck Screw Tub", "Masonry Anchor Pack", "Galvanized Nail Box", "Hex Bolt Set", "Wall Plug Kit", "Corner Brackets", "Hinge Pair"],
  "safety-equipment": ["Safety Glasses", "Cut Resistant Gloves", "Hard Hat", "Dust Mask Pack", "High Visibility Vest", "Ear Defender", "Knee Pads"],
  "lawn-garden": ["Garden Hose", "Pruning Shears", "Soil Rake", "Sprayer Bottle", "Leaf Rake", "Outdoor Broom", "Garden Spade"],
  "cleaning-supplies": ["Shop Degreaser", "Heavy Duty Mop", "Microfiber Cloth Pack", "Contractor Trash Bags", "Scrub Brush", "Storage Bin"],
  "adhesives-sealants": ["Silicone Sealant", "Construction Adhesive", "Epoxy Syringe", "Caulk Gun", "Wood Filler", "Thread Locker"],
  "hardware-accessories": ["Padlock", "Shelf Bracket", "Utility Hook Pack", "Cabinet Pull Set", "Door Stop", "Chain Roll", "Storage Organizer"]
};

const assetsByCategory: Record<string, string[]> = {
  "power-tools": ["/products/power-drill.jpg", "/products/power-saw.jpg", "/products/hand-sockets.jpg"],
  "hand-tools": ["/products/hand-wrenches.jpg", "/products/hand-sockets.jpg", "/products/fasteners-screws.jpg"],
  "paint-decorating": ["/products/paint-buckets.jpg", "/products/paint-roller.jpg", "/products/adhesive-sealing.jpg"],
  plumbing: ["/products/plumbing-faucet.jpg", "/products/hand-wrenches.jpg", "/products/fasteners-screws.jpg"],
  electrical: ["/products/electrical-meter.jpg", "/products/electrical-panel.jpg", "/products/electrical-wires.jpg"],
  "building-materials": ["/products/building-bricks.jpg", "/products/building-saw.jpg", "/products/safety-helmet.jpg"],
  "fasteners-fixings": ["/products/fasteners-screws.jpg", "/products/hand-wrenches.jpg", "/products/hand-sockets.jpg"],
  "safety-equipment": ["/products/safety-helmet.jpg", "/products/building-saw.jpg", "/products/electrical-panel.jpg"],
  "lawn-garden": ["/products/garden-tools.jpg", "/products/garden-table.jpg", "/products/cleaning-supplies.jpg"],
  "cleaning-supplies": ["/products/cleaning-supplies.jpg", "/products/garden-tools.jpg", "/products/paint-buckets.jpg"],
  "adhesives-sealants": ["/products/adhesive-glue-gun.jpg", "/products/adhesive-sealing.jpg", "/products/paint-roller.jpg"],
  "hardware-accessories": ["/products/hardware-hooks.jpg", "/products/fasteners-screws.jpg", "/products/hand-sockets.jpg"]
};

const productsBase = categories.flatMap((category, categoryIndex) =>
  Array.from({ length: categoryIndex < 8 ? 7 : 6 }, (_, itemIndex) => {
    const n = itemIndex + 1;
    const idNumber = categoryIndex * 10 + n;
    const baseName = namesByCategory[category.slug][itemIndex % namesByCategory[category.slug].length];
    const name = `${baseName} ${n > 3 ? "Pro" : "Trade"} ${categoryIndex + 1}${n}`;
    const slug = `${category.slug}-${baseName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${n}`;
    const brand = brands[(categoryIndex + itemIndex) % brands.length];
    const price = Number((8.99 + categoryIndex * 7 + itemIndex * 12.75 + (category.slug === "building-materials" ? 35 : 0)).toFixed(2));
    const stockSeed = categoryIndex + itemIndex;
    const categoryAssets = assetsByCategory[category.slug];
    const image = categoryAssets[itemIndex % categoryAssets.length];
    return {
      id: `prod-${String(idNumber).padStart(3, "0")}`,
      slug,
      name,
      brand,
      sku: `BM-${category.slug.slice(0, 3).toUpperCase()}-${1000 + idNumber}`,
      category: category.name,
      department: category.department,
      description: `${name} is selected for dependable job-site performance, practical everyday use, and fast pickup from local stock.`,
      price,
      image,
      images: [image, categoryAssets[(itemIndex + 1) % categoryAssets.length], categoryAssets[(itemIndex + 2) % categoryAssets.length]],
      rating: Number((3.9 + ((stockSeed % 9) / 10)).toFixed(1)),
      reviewCount: 12 + stockSeed * 3,
      tags: [
        category.department,
        category.name,
        itemIndex % 2 === 0 ? "Contractor Choice" : "Homeowner Favorite",
        itemIndex % 3 === 0 ? "Bulk eligible" : "Pickup ready"
      ],
      stockByLocation: {
        "main-branch": 4 + ((stockSeed * 3) % 28),
        "north-yard": category.department === "Building Materials" ? 40 + itemIndex * 3 : (stockSeed * 2) % 18,
        "east-tools": category.department === "Tools" ? 18 + itemIndex : (stockSeed * 5) % 15,
        "west-paint": category.department === "Paint" ? 30 + itemIndex * 2 : (stockSeed * 4) % 10,
        "south-garden": category.department === "Garden" ? 24 + itemIndex * 2 : (stockSeed * 6) % 11
      },
      isFeatured: stockSeed % 4 === 0,
      isBestSeller: stockSeed % 5 === 0,
      isNew: stockSeed % 7 === 0,
      isBulkDeal: stockSeed % 6 === 0,
      requiresQuote: category.department === "Building Materials" && itemIndex % 3 === 0,
      specifications: {
        Material: category.department === "Paint" ? "Low VOC acrylic" : "Trade-grade mixed material",
        Finish: category.department === "Tools" ? "Rubber grip / steel" : "Job-site ready",
        Use: "Residential, trade, and maintenance work",
        Pack: itemIndex % 2 === 0 ? "Single item" : "Multi-pack"
      },
      keyFeatures: [
        "Reliable option for common project requirements",
        "Available for pickup from selected branches",
        "Suitable for homeowner and contractor use",
        "Supported by BuildMate product advice"
      ],
      warranty: itemIndex % 2 === 0 ? "1 year manufacturer warranty" : "Limited lifetime warranty",
      weight: `${(0.4 + itemIndex * 0.7 + categoryIndex * 0.2).toFixed(1)} lb`,
      dimensions: `${8 + itemIndex} x ${5 + categoryIndex} x ${2 + (itemIndex % 4)} in`,
      relatedProductIds: []
    } satisfies Product;
  })
);

export const products: Product[] = productsBase.map((product, index, all) => ({
  ...product,
  relatedProductIds: [all[(index + 1) % all.length].id, all[(index + 7) % all.length].id, all[(index + 13) % all.length].id]
}));

export const featuredProducts = products.filter((product) => product.isFeatured).slice(0, 8);

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
