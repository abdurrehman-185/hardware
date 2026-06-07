import type { Service } from "@/types";

export const services: Service[] = [
  { id: "svc-key", slug: "key-cutting", name: "Key cutting", icon: "KeyRound", description: "Fast duplicate keys for homes, offices, gates, and padlocks.", availability: ["Main Branch", "East Tools & Trade"], price: "From $4.99" },
  { id: "svc-paint", slug: "paint-mixing", name: "Paint mixing", icon: "PaintBucket", description: "Color matching and custom paint mixing for rooms, rentals, and job sites.", availability: ["Main Branch", "West Paint Center"], price: "Free with paint purchase" },
  { id: "svc-rental", slug: "tool-rental", name: "Tool rental", icon: "Drill", description: "Rent high-demand tools for short projects without buying equipment.", availability: ["Main Branch", "East Tools & Trade"], price: "Daily and weekly rates" },
  { id: "svc-delivery", slug: "bulk-delivery", name: "Bulk delivery", icon: "Truck", description: "Schedule local delivery for heavy, bulky, or repeat supply orders.", availability: ["Main Branch", "North Yard", "South Garden & Supplies"], price: "From $24.99" },
  { id: "svc-special", slug: "special-orders", name: "Special orders", icon: "PackageSearch", description: "Source hard-to-find parts, brands, and material quantities.", availability: ["All locations"], price: "Quote required" },
  { id: "svc-quotes", slug: "contractor-quotes", name: "Contractor quotes", icon: "ClipboardList", description: "Fast project quotes for bulk materials, tools, and scheduled pickup.", availability: ["Main Branch", "North Yard"], price: "Free" },
  { id: "svc-source", slug: "product-sourcing", name: "Product sourcing", icon: "Search", description: "Let the trade desk find matched products for your project spec.", availability: ["All locations"], price: "Free consultation" },
  { id: "svc-advice", slug: "diy-advice", name: "DIY advice", icon: "MessagesSquare", description: "Practical guidance for repairs, installation, and material selection.", availability: ["All locations"], price: "Free" },
  { id: "svc-jobsite", slug: "job-site-delivery", name: "Job-site delivery", icon: "MapPinned", description: "Delivery windows designed around active project schedules.", availability: ["Main Branch", "North Yard"], price: "Quote required" },
  { id: "svc-cutting", slug: "cutting-services", name: "Cutting services", icon: "Scissors", description: "Wood, glass, and acrylic cutting support at selected branches.", availability: ["Main Branch", "East Tools & Trade"], price: "From $7.99" }
];
