import {
  SpaceInput,
  DesignData,
  Room,
  FurnitureItem,
  MaterialSelection,
  BudgetItem,
  COLOR_PALETTES,
  FURNITURE_CATALOG,
} from './types';

function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

const BASE_COST_PER_SQ_FT: Record<string, number> = {
  low: 1800,
  medium: 3500,
  premium: 7000,
};

const STYLE_MULTIPLIER: Record<string, number> = {
  modern: 1.1,
  traditional: 1.0,
  minimalist: 0.9,
  luxury: 1.8,
  industrial: 0.95,
  scandinavian: 1.05,
};

const TIER_MULTIPLIER: Record<string, number> = {
  low: 0.6,
  medium: 1.0,
  premium: 1.8,
};

const SPACE_TYPE_ROOMS: Record<string, string[]> = {
  home: ['living', 'kitchen', 'bedroom', 'bathroom'],
  apartment: ['living', 'kitchen', 'bedroom', 'bathroom'],
  office: ['reception', 'workspace', 'meeting', 'pantry'],
  school: ['classroom', 'laboratory', 'library', 'staffroom'],
  shop: ['display', 'storage', 'counter', 'billing'],
  restaurant: ['dining', 'kitchen', 'bar', 'restroom'],
  clinic: ['reception', 'consultation', 'treatment', 'waiting'],
  warehouse: ['storage', 'loading', 'office', 'packaging'],
};

const ROOM_DISPLAY_NAMES: Record<string, string> = {
  living: 'Living Room',
  kitchen: 'Kitchen',
  bedroom: 'Bedroom',
  bathroom: 'Bathroom',
  reception: 'Reception',
  workspace: 'Workspace',
  meeting: 'Meeting Room',
  pantry: 'Pantry',
  classroom: 'Classroom',
  laboratory: 'Laboratory',
  library: 'Library',
  staffroom: 'Staff Room',
  display: 'Display Area',
  storage: 'Storage',
  counter: 'Counter',
  billing: 'Billing Area',
  dining: 'Dining Area',
  bar: 'Bar',
  restroom: 'Restroom',
  consultation: 'Consultation Room',
  treatment: 'Treatment Room',
  waiting: 'Waiting Area',
  loading: 'Loading Bay',
  office: 'Office',
  packaging: 'Packaging Area',
};

const RENOVATION_MATERIALS: MaterialSelection[] = [
  { id: 'rm-wall-putty', category: 'Wall Finish', name: 'Wall Putty & Primer', price: 45, isEcoFriendly: false, color: '#FFFFFF' },
  { id: 'rm-vitrified-tiles', category: 'Flooring', name: 'Vitrified Tiles', price: 85, isEcoFriendly: false, color: '#E0E0E0' },
  { id: 'rm-commercial-plywood', category: 'Carpentry', name: 'Commercial Plywood', price: 120, isEcoFriendly: false, color: '#8D6E63' },
  { id: 'rm-waterproofing', category: 'Waterproofing', name: 'Waterproofing Compound', price: 55, isEcoFriendly: false, color: '#B0BEC5' },
  { id: 'rm-white-cement', category: 'Wall Finish', name: 'White Cement Putty', price: 35, isEcoFriendly: false, color: '#FAFAFA' },
];

const STYLE_SPECIFIC_MATERIALS: Record<string, MaterialSelection[]> = {
  luxury: [
    { id: 'rm-italian-marble', category: 'Flooring', name: 'Italian Marble Cladding', price: 350, isEcoFriendly: false, color: '#F5F5DC' },
  ],
  industrial: [
    { id: 'rm-epoxy-coating', category: 'Flooring', name: 'Epoxy Floor Coating', price: 95, isEcoFriendly: false, color: '#37474F' },
  ],
};

const RENOVATION_BUDGET_ITEMS = [
  { itemName: 'Demolition & Debris Removal', baseUnitPrice: 55 },
  { itemName: 'Wall Putty & Primer', baseUnitPrice: 45 },
  { itemName: 'Waterproofing', baseUnitPrice: 65 },
  { itemName: 'Tile Removal & Relay', baseUnitPrice: 90 },
  { itemName: 'Carpentry & Modular Work', baseUnitPrice: 150 },
  { itemName: 'Plumbing Retrofit', baseUnitPrice: 110 },
  { itemName: 'Electrical Rewiring', baseUnitPrice: 95 },
];

const BUDGET_CATEGORIES = [
  { category: 'Civil Work', items: [
    { itemName: 'Foundation & Structural', baseUnitPrice: 250 },
    { itemName: 'Masonry & Plastering', baseUnitPrice: 120 },
    { itemName: 'Flooring & Tiling', baseUnitPrice: 180 },
  ]},
  { category: 'Interior', items: [
    { itemName: 'False Ceiling', baseUnitPrice: 95 },
    { itemName: 'Wall Painting & Finishing', baseUnitPrice: 55 },
    { itemName: 'Doors & Windows', baseUnitPrice: 140 },
  ]},
  { category: 'Furniture', items: [
    { itemName: 'Modular Kitchen', baseUnitPrice: 200 },
    { itemName: 'Wardrobes & Storage', baseUnitPrice: 160 },
    { itemName: 'Loose Furniture', baseUnitPrice: 120 },
  ]},
  { category: 'Electrical & Plumbing', items: [
    { itemName: 'Wiring & Switches', baseUnitPrice: 75 },
    { itemName: 'Plumbing & Sanitary', baseUnitPrice: 90 },
    { itemName: 'Lighting Fixtures', baseUnitPrice: 65 },
  ]},
  { category: 'Renovation', items: RENOVATION_BUDGET_ITEMS },
];

const DESIGN_VARIANT_NAMES = ['Option A', 'Option B', 'Option C'];

const LIGHTING_PRESETS: Record<string, string> = {
  modern: 'Cool White LED',
  traditional: 'Warm Yellow CFL',
  minimalist: 'Neutral White LED',
  luxury: 'Warm White Chandelier',
  industrial: 'Cool White Track',
  scandinavian: 'Daylight LED Panel',
};

function generateRoomLayout(
  roomType: string,
  index: number,
  totalRooms: number,
  area: number,
  palette: string[],
  variant: number
): Room {
  const roomWidth = Math.max(3, Math.round((area / totalRooms) * 0.3));
  const roomHeight = Math.max(3, Math.round((area / totalRooms) * 0.25));

  const cols = Math.ceil(Math.sqrt(totalRooms));
  const row = Math.floor(index / cols);
  const col = index % cols;
  const x = col * (roomWidth + 1) + variant;
  const y = row * (roomHeight + 1) + variant * 0.5;

  const furniture: FurnitureItem[] = [];
  const catalog = FURNITURE_CATALOG[roomType] || FURNITURE_CATALOG['office'] || [];

  catalog.forEach((item, fi) => {
    furniture.push({
      id: generateId(),
      type: item.type,
      name: item.name,
      x: Math.round(5 + fi * (item.defaultWidth * 0.15) + variant * 0.3),
      y: Math.round(5 + fi * (item.defaultHeight * 0.15) + variant * 0.2),
      width: item.defaultWidth,
      height: item.defaultHeight,
      rotation: 0,
      color: item.color,
    });
  });

  return {
    id: generateId(),
    name: ROOM_DISPLAY_NAMES[roomType] || roomType,
    type: roomType,
    x: Math.round(x),
    y: Math.round(y),
    width: roomWidth,
    height: roomHeight,
    color: palette[index % palette.length],
    furniture,
  };
}

export function generateDesigns(input: SpaceInput): DesignData[] {
  const palette = COLOR_PALETTES[input.style];
  const roomTypes = SPACE_TYPE_ROOMS[input.spaceType] || SPACE_TYPE_ROOMS['home'];
  const baseCost = BASE_COST_PER_SQ_FT[input.budgetTier];
  const styleMult = STYLE_MULTIPLIER[input.style];
  const ecoPremium = input.sustainabilityMode ? 1.15 : 1.0;
  const estimatedBudget = Math.round(input.area * baseCost * styleMult * ecoPremium);

  const baseMaterials: MaterialSelection[] = RENOVATION_MATERIALS.map((m) => ({
    ...m,
    id: generateId(),
    isEcoFriendly: input.sustainabilityMode,
    price: input.sustainabilityMode ? Math.round(m.price * 1.2) : m.price,
  }));

  const styleMaterials = STYLE_SPECIFIC_MATERIALS[input.style] || [];
  const styleMaterialsMapped: MaterialSelection[] = styleMaterials.map((m) => ({
    ...m,
    id: generateId(),
    isEcoFriendly: input.sustainabilityMode,
    price: input.sustainabilityMode ? Math.round(m.price * 1.2) : m.price,
  }));

  const allMaterials = [...baseMaterials, ...styleMaterialsMapped];

  const designs: DesignData[] = [];

  for (let v = 0; v < 3; v++) {
    const rooms: Room[] = roomTypes.map((roomType, i) =>
      generateRoomLayout(roomType, i, roomTypes.length, input.area, palette, v)
    );

    designs.push({
      id: generateId(),
      name: `${DESIGN_VARIANT_NAMES[v]} - ${input.style.charAt(0).toUpperCase() + input.style.slice(1)} ${input.spaceType.charAt(0).toUpperCase() + input.spaceType.slice(1)}`,
      description: `Design variant ${v + 1} for a ${input.style} ${input.spaceType} spanning ${input.area} sq ft${input.sustainabilityMode ? ' with eco-friendly materials' : ''}.`,
      spaceType: input.spaceType,
      area: input.area,
      length: input.length,
      width: input.width,
      location: input.location,
      style: input.style,
      budgetTier: input.budgetTier,
      estimatedBudget: estimatedBudget + (v - 1) * Math.round(estimatedBudget * 0.05),
      rooms,
      colorPalette: palette,
      materials: allMaterials.map((m) => ({ ...m, id: generateId() })),
      lightingPreset: LIGHTING_PRESETS[input.style] || 'Neutral White LED',
      isFavorite: false,
      thumbnailUrl: '',
      sustainabilityMode: input.sustainabilityMode,
    });
  }

  return designs;
}

export function generateBudgetItems(design: DesignData): BudgetItem[] {
  const tierMult = TIER_MULTIPLIER[design.budgetTier];
  const ecoPremium = design.sustainabilityMode ? 1.15 : 1.0;
  const items: BudgetItem[] = [];

  for (const cat of BUDGET_CATEGORIES) {
    for (const item of cat.items) {
      const quantity = Math.max(1, Math.round(design.area / 100));
      const unitPrice = Math.round(item.baseUnitPrice * tierMult * ecoPremium);
      items.push({
        id: generateId(),
        category: cat.category,
        itemName: item.itemName,
        quantity,
        unitPrice,
        totalPrice: quantity * unitPrice,
        isEcoFriendly: design.sustainabilityMode,
      });
    }
  }

  return items;
}
