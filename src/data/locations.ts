import type { Location } from "@/types";

export const locations: Location[] = [
  {
    id: "main-branch",
    name: "Main Branch",
    address: "125 Industrial Avenue, Springfield, USA",
    phone: "+1 (555) 014-2040",
    hours: "Mon-Sat 7:00 AM-7:00 PM, Sun 9:00 AM-4:00 PM",
    services: ["Pickup", "Delivery", "Paint mixing", "Tool rental", "Contractor desk"],
    pickupAvailable: true,
    deliveryRadius: "25 miles",
    manager: "Morgan Ellis"
  },
  {
    id: "north-yard",
    name: "North Yard",
    address: "42 Builder Road, North Springfield, USA",
    phone: "+1 (555) 014-2090",
    hours: "Mon-Sat 6:30 AM-6:30 PM",
    services: ["Bulk materials", "Job-site delivery", "Concrete", "Lumber"],
    pickupAvailable: true,
    deliveryRadius: "35 miles",
    manager: "Riley Chen"
  },
  {
    id: "east-tools",
    name: "East Tools & Trade",
    address: "880 Trade Street, East Springfield, USA",
    phone: "+1 (555) 014-2077",
    hours: "Mon-Sun 8:00 AM-6:00 PM",
    services: ["Tool rental", "Key cutting", "Electrical counter", "Special orders"],
    pickupAvailable: true,
    deliveryRadius: "20 miles",
    manager: "Avery Brooks"
  },
  {
    id: "west-paint",
    name: "West Paint Center",
    address: "305 Decor Lane, West Springfield, USA",
    phone: "+1 (555) 014-2055",
    hours: "Mon-Sat 8:00 AM-7:00 PM, Sun 10:00 AM-4:00 PM",
    services: ["Paint mixing", "Color matching", "Wallpaper tools", "Decor advice"],
    pickupAvailable: true,
    deliveryRadius: "15 miles",
    manager: "Sam Patel"
  },
  {
    id: "south-garden",
    name: "South Garden & Supplies",
    address: "19 Greenway Court, South Springfield, USA",
    phone: "+1 (555) 014-2066",
    hours: "Mon-Sun 8:00 AM-5:00 PM",
    services: ["Garden", "Seasonal", "Outdoor tools", "Local delivery"],
    pickupAvailable: true,
    deliveryRadius: "18 miles",
    manager: "Jordan Hayes"
  }
];
