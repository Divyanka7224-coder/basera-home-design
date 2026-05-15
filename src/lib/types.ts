export type SpaceType = 'home' | 'office' | 'school' | 'shop' | 'restaurant' | 'clinic' | 'warehouse' | 'apartment';
export type DesignStyle = 'modern' | 'traditional' | 'minimalist' | 'luxury' | 'industrial' | 'scandinavian';
export type BudgetTier = 'low' | 'medium' | 'premium';
export type ViewMode = '2d' | '3d' | 'walkthrough';
export type MarketplaceCategory = 'contractor' | 'designer' | 'furniture' | 'painter' | 'materials' | 'accessories' | 'renovation';

export interface SpaceInput {
  name: string;
  spaceType: SpaceType;
  area: number;
  length: number;
  width: number;
  location: string;
  floors: number;
  rooms: number;
  purpose: string;
  style: DesignStyle;
  budgetTier: BudgetTier;
  sustainabilityMode: boolean;
}

export interface Room {
  id: string;
  name: string;
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  furniture: FurnitureItem[];
}

export interface FurnitureItem {
  id: string;
  type: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  color: string;
}

export interface DesignData {
  id?: string;
  name: string;
  description: string;
  spaceType: SpaceType;
  area: number;
  length: number;
  width: number;
  location: string;
  style: DesignStyle;
  budgetTier: BudgetTier;
  estimatedBudget: number;
  rooms: Room[];
  colorPalette: string[];
  materials: MaterialSelection[];
  lightingPreset: string;
  isFavorite: boolean;
  thumbnailUrl: string;
  sustainabilityMode: boolean;
}

export interface MaterialSelection {
  id: string;
  category: string;
  name: string;
  price: number;
  isEcoFriendly: boolean;
  color: string;
}

export interface BudgetItem {
  id: string;
  category: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  isEcoFriendly: boolean;
}

export interface MarketplaceListing {
  id: string;
  category: MarketplaceCategory;
  businessName: string;
  description: string;
  contactPhone: string;
  contactEmail: string;
  location: string;
  websiteUrl: string;
  serviceDetails: string;
  estimatedPricing: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface UserProfile {
  id: string;
  fullName: string;
  avatarUrl: string;
  phone: string;
  location: string;
  sustainabilityMode: boolean;
}

export const SPACE_TYPE_OPTIONS: { value: SpaceType; label: string; icon: string }[] = [
  { value: 'home', label: 'Home', icon: 'Home' },
  { value: 'apartment', label: 'Apartment', icon: 'Building2' },
  { value: 'office', label: 'Office', icon: 'Briefcase' },
  { value: 'school', label: 'School', icon: 'GraduationCap' },
  { value: 'shop', label: 'Shop', icon: 'ShoppingBag' },
  { value: 'restaurant', label: 'Restaurant', icon: 'UtensilsCrossed' },
  { value: 'clinic', label: 'Clinic', icon: 'Heart' },
  { value: 'warehouse', label: 'Warehouse', icon: 'Warehouse' },
];

export const STYLE_OPTIONS: { value: DesignStyle; label: string; description: string }[] = [
  { value: 'modern', label: 'Modern', description: 'Clean lines, open spaces, contemporary materials' },
  { value: 'traditional', label: 'Traditional', description: 'Classic elegance, ornate details, warm tones' },
  { value: 'minimalist', label: 'Minimalist', description: 'Less is more, functional, uncluttered' },
  { value: 'luxury', label: 'Luxury', description: 'Premium materials, grand spaces, opulent finishes' },
  { value: 'industrial', label: 'Industrial', description: 'Raw materials, exposed structures, urban feel' },
  { value: 'scandinavian', label: 'Scandinavian', description: 'Light woods, neutral tones, cozy simplicity' },
];

export const COLOR_PALETTES: Record<DesignStyle, string[]> = {
  modern: ['#2D3436', '#636E72', '#DFE6E9', '#0984E3', '#00B894', '#FDCB6E'],
  traditional: ['#6D4C41', '#8D6E63', '#D7CCC8', '#BF360C', '#E65100', '#FFCC80'],
  minimalist: ['#FAFAFA', '#E0E0E0', '#BDBDBD', '#212121', '#424242', '#757575'],
  luxury: ['#1A1A2E', '#16213E', '#0F3460', '#E94560', '#D4AF37', '#F5F5DC'],
  industrial: ['#37474F', '#546E7A', '#78909C', '#B0BEC5', '#CFD8DC', '#FF6F00'],
  scandinavian: ['#FAFAFA', '#ECEFF1', '#CFD8DC', '#5D4037', '#8D6E63', '#A1887F'],
};

export const FURNITURE_CATALOG: Record<string, { type: string; name: string; defaultWidth: number; defaultHeight: number; color: string }[]> = {
  living: [
    { type: 'sofa', name: 'Sofa', defaultWidth: 80, defaultHeight: 35, color: '#546E7A' },
    { type: 'coffee-table', name: 'Coffee Table', defaultWidth: 50, defaultHeight: 30, color: '#8D6E63' },
    { type: 'tv-unit', name: 'TV Unit', defaultWidth: 60, defaultHeight: 15, color: '#37474F' },
    { type: 'armchair', name: 'Armchair', defaultWidth: 35, defaultHeight: 35, color: '#78909C' },
    { type: 'bookshelf', name: 'Bookshelf', defaultWidth: 40, defaultHeight: 12, color: '#6D4C41' },
  ],
  bedroom: [
    { type: 'bed-double', name: 'Double Bed', defaultWidth: 60, defaultHeight: 70, color: '#5D4037' },
    { type: 'bed-single', name: 'Single Bed', defaultWidth: 40, defaultHeight: 70, color: '#5D4037' },
    { type: 'wardrobe', name: 'Wardrobe', defaultWidth: 50, defaultHeight: 15, color: '#4E342E' },
    { type: 'nightstand', name: 'Nightstand', defaultWidth: 18, defaultHeight: 18, color: '#6D4C41' },
    { type: 'dresser', name: 'Dresser', defaultWidth: 40, defaultHeight: 15, color: '#5D4037' },
  ],
  kitchen: [
    { type: 'counter', name: 'Counter', defaultWidth: 60, defaultHeight: 15, color: '#78909C' },
    { type: 'island', name: 'Kitchen Island', defaultWidth: 50, defaultHeight: 30, color: '#546E7A' },
    { type: 'fridge', name: 'Refrigerator', defaultWidth: 20, defaultHeight: 18, color: '#B0BEC5' },
    { type: 'stove', name: 'Stove', defaultWidth: 20, defaultHeight: 15, color: '#37474F' },
    { type: 'sink', name: 'Sink', defaultWidth: 20, defaultHeight: 12, color: '#CFD8DC' },
  ],
  bathroom: [
    { type: 'bathtub', name: 'Bathtub', defaultWidth: 35, defaultHeight: 20, color: '#ECEFF1' },
    { type: 'toilet', name: 'Toilet', defaultWidth: 15, defaultHeight: 12, color: '#FAFAFA' },
    { type: 'vanity', name: 'Vanity', defaultWidth: 30, defaultHeight: 12, color: '#B0BEC5' },
    { type: 'shower', name: 'Shower', defaultWidth: 30, defaultHeight: 30, color: '#CFD8DC' },
  ],
  office: [
    { type: 'desk', name: 'Desk', defaultWidth: 60, defaultHeight: 30, color: '#5D4037' },
    { type: 'office-chair', name: 'Office Chair', defaultWidth: 20, defaultHeight: 20, color: '#37474F' },
    { type: 'filing-cabinet', name: 'Filing Cabinet', defaultWidth: 18, defaultHeight: 15, color: '#78909C' },
    { type: 'meeting-table', name: 'Meeting Table', defaultWidth: 60, defaultHeight: 30, color: '#6D4C41' },
  ],
  dining: [
    { type: 'dining-table', name: 'Dining Table', defaultWidth: 60, defaultHeight: 40, color: '#5D4037' },
    { type: 'dining-chair', name: 'Dining Chair', defaultWidth: 15, defaultHeight: 15, color: '#6D4C41' },
    { type: 'cabinet', name: 'Cabinet', defaultWidth: 50, defaultHeight: 15, color: '#4E342E' },
  ],
};
