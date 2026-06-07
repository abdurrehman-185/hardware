import type { RentalItem } from "@/types";

export const rentals: RentalItem[] = [
  { id: "rent-drill", name: "Hammer Drill", category: "Power tools", image: "from-slate-800 via-orange-500 to-yellow-300", dailyRate: 24, weeklyRate: 105, deposit: 75, availability: "Available today" },
  { id: "rent-ladder", name: "Extension Ladder", category: "Access", image: "from-zinc-700 via-slate-400 to-orange-400", dailyRate: 18, weeklyRate: 78, deposit: 60, availability: "2 at Main Branch" },
  { id: "rent-pressure", name: "Pressure Washer", category: "Cleaning", image: "from-blue-900 via-cyan-500 to-slate-100", dailyRate: 36, weeklyRate: 160, deposit: 100, availability: "Available this week" },
  { id: "rent-mixer", name: "Concrete Mixer", category: "Building", image: "from-stone-800 via-stone-500 to-orange-300", dailyRate: 44, weeklyRate: 205, deposit: 150, availability: "North Yard pickup" },
  { id: "rent-tile", name: "Tile Cutter", category: "Finishing", image: "from-slate-800 via-teal-500 to-zinc-100", dailyRate: 28, weeklyRate: 120, deposit: 90, availability: "Available tomorrow" },
  { id: "rent-generator", name: "Portable Generator", category: "Electrical", image: "from-yellow-600 via-orange-500 to-slate-800", dailyRate: 52, weeklyRate: 245, deposit: 200, availability: "Call to confirm" },
  { id: "rent-sander", name: "Floor Sander", category: "Decorating", image: "from-amber-800 via-orange-400 to-zinc-200", dailyRate: 48, weeklyRate: 220, deposit: 175, availability: "Available today" },
  { id: "rent-saw", name: "Miter Saw", category: "Power tools", image: "from-zinc-800 via-red-500 to-slate-300", dailyRate: 34, weeklyRate: 150, deposit: 110, availability: "East Tools & Trade" },
  { id: "rent-pump", name: "Water Transfer Pump", category: "Plumbing", image: "from-blue-900 via-sky-500 to-cyan-200", dailyRate: 32, weeklyRate: 145, deposit: 95, availability: "Available today" },
  { id: "rent-compactor", name: "Plate Compactor", category: "Building", image: "from-stone-900 via-stone-600 to-yellow-400", dailyRate: 58, weeklyRate: 265, deposit: 220, availability: "North Yard only" },
  { id: "rent-aerator", name: "Lawn Aerator", category: "Garden", image: "from-green-900 via-emerald-500 to-lime-300", dailyRate: 40, weeklyRate: 180, deposit: 120, availability: "Seasonal" },
  { id: "rent-sprayer", name: "Paint Sprayer", category: "Decorating", image: "from-sky-900 via-teal-500 to-orange-300", dailyRate: 42, weeklyRate: 190, deposit: 125, availability: "West Paint Center" }
];
