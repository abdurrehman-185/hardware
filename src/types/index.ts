export type StockByLocation = Record<string, number>;

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  sku: string;
  category: string;
  department: string;
  description: string;
  price: number;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  tags: string[];
  stockByLocation: StockByLocation;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNew: boolean;
  isBulkDeal: boolean;
  requiresQuote: boolean;
  specifications: Record<string, string>;
  keyFeatures: string[];
  warranty: string;
  weight: string;
  dimensions: string;
  relatedProductIds: string[];
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  department: string;
  description: string;
  icon: string;
  image: string;
  productCount: number;
};

export type Location = {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  services: string[];
  pickupAvailable: boolean;
  deliveryRadius: string;
  manager: string;
};

export type Service = {
  id: string;
  slug: string;
  name: string;
  icon: string;
  description: string;
  availability: string[];
  price: string;
};

export type Deal = {
  id: string;
  title: string;
  category: string;
  description: string;
  discountLabel: string;
  expiryDate: string;
  promoCode: string;
  productIds: string[];
};

export type RentalItem = {
  id: string;
  name: string;
  category: string;
  image: string;
  dailyRate: number;
  weeklyRate: number;
  deposit: number;
  availability: string;
};

export type ProjectGuide = {
  slug: string;
  title: string;
  difficulty: string;
  estimatedTime: string;
  toolsNeeded: string[];
  materialsNeeded: string[];
  safetyNotes: string[];
  checklist: string[];
  productIds: string[];
};

export type Review = {
  id: string;
  name: string;
  customerType: string;
  rating: number;
  text: string;
};

export type CartLine = {
  productId: string;
  quantity: number;
};
