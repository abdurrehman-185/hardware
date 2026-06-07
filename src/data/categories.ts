import type { Category } from "@/types";

export const categories: Category[] = [
  { id: "power-tools", slug: "power-tools", name: "Power Tools", department: "Tools", icon: "Drill", image: "power", description: "Cordless drills, saws, grinders, sanders, and trade-ready kits.", productCount: 12 },
  { id: "hand-tools", slug: "hand-tools", name: "Hand Tools", department: "Tools", icon: "Hammer", image: "hand", description: "Hammers, levels, tape measures, screwdrivers, pliers, and toolboxes.", productCount: 10 },
  { id: "paint-decorating", slug: "paint-decorating", name: "Paint & Decorating", department: "Paint", icon: "Paintbrush", image: "paint", description: "Interior paint, primers, rollers, brushes, trays, and prep supplies.", productCount: 10 },
  { id: "plumbing", slug: "plumbing", name: "Plumbing", department: "Plumbing", icon: "Wrench", image: "plumbing", description: "Pipe, fittings, valves, sealants, traps, and repair parts.", productCount: 9 },
  { id: "electrical", slug: "electrical", name: "Electrical", department: "Electrical", icon: "Zap", image: "electrical", description: "Wire, outlets, breakers, lighting, conduit, and job-site power.", productCount: 9 },
  { id: "building-materials", slug: "building-materials", name: "Building Materials", department: "Building Materials", icon: "Blocks", image: "building", description: "Cement, timber, drywall, insulation, panels, and masonry essentials.", productCount: 10 },
  { id: "fasteners-fixings", slug: "fasteners-fixings", name: "Fasteners & Fixings", department: "Hardware", icon: "Nut", image: "fasteners", description: "Screws, nails, anchors, bolts, washers, brackets, and hinges.", productCount: 8 },
  { id: "safety-equipment", slug: "safety-equipment", name: "Safety Equipment", department: "Safety", icon: "ShieldCheck", image: "safety", description: "Gloves, eye protection, masks, helmets, vests, and site protection.", productCount: 7 },
  { id: "lawn-garden", slug: "lawn-garden", name: "Lawn & Garden", department: "Garden", icon: "Leaf", image: "garden", description: "Outdoor tools, hoses, soil care, sprayers, and garden hardware.", productCount: 7 },
  { id: "cleaning-supplies", slug: "cleaning-supplies", name: "Cleaning Supplies", department: "Cleaning", icon: "Sparkles", image: "cleaning", description: "Shop cleaning, degreasers, brushes, cloths, bins, and janitorial supplies.", productCount: 6 },
  { id: "adhesives-sealants", slug: "adhesives-sealants", name: "Adhesives & Sealants", department: "Adhesives", icon: "Droplets", image: "adhesives", description: "Silicone, construction adhesive, epoxy, tapes, caulk, and fillers.", productCount: 7 },
  { id: "hardware-accessories", slug: "hardware-accessories", name: "Hardware Accessories", department: "Hardware", icon: "Settings", image: "hardware", description: "Locks, hooks, chain, storage, cabinet fittings, and repair accessories.", productCount: 8 }
];
