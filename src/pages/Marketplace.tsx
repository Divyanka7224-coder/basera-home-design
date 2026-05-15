import { useState } from 'react';
import { Search, Star, MapPin, Phone, Globe, Mail, ListFilter as Filter, HardHat, Palette, Sofa, PaintBucket, BrickWall, Lamp, CircleCheck as CheckCircle2, IndianRupee, Wrench, Image, Clock, Shield } from 'lucide-react';
import { MarketplaceCategory, MarketplaceListing } from '../lib/types';

const categoryIcons: Record<MarketplaceCategory, React.ReactNode> = {
  contractor: <HardHat className="w-4 h-4" />,
  designer: <Palette className="w-4 h-4" />,
  furniture: <Sofa className="w-4 h-4" />,
  painter: <PaintBucket className="w-4 h-4" />,
  materials: <BrickWall className="w-4 h-4" />,
  accessories: <Lamp className="w-4 h-4" />,
  renovation: <Wrench className="w-4 h-4" />,
};

const categoryLabels: Record<MarketplaceCategory, string> = {
  contractor: 'Contractor',
  designer: 'Designer',
  furniture: 'Furniture',
  painter: 'Painter',
  materials: 'Materials',
  accessories: 'Accessories',
  renovation: 'Renovation',
};

const categoryImages: Record<MarketplaceCategory, string> = {
  contractor: 'https://images.pexels.com/photos/1095814/pexels-photo-1095814.jpeg?auto=compress&cs=tinysrgb&w=800',
  designer: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=800',
  furniture: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=800',
  painter: 'https://images.pexels.com/photos/3760529/pexels-photo-3760529.jpeg?auto=compress&cs=tinysrgb&w=800',
  materials: 'https://images.pexels.com/photos/162557/pebble-floor-stone-bath-162557.jpeg?auto=compress&cs=tinysrgb&w=800',
  accessories: 'https://images.pexels.com/photos/1128117/pexels-photo-1128117.jpeg?auto=compress&cs=tinysrgb&w=800',
  renovation: 'https://images.pexels.com/photos/434139/pexels-photo-434139.jpeg?auto=compress&cs=tinysrgb&w=800',
};

const listingImages: Record<number, string> = {
  1: 'https://images.pexels.com/photos/1095814/pexels-photo-1095814.jpeg?auto=compress&cs=tinysrgb&w=800',
  2: 'https://images.pexels.com/photos/1501189/pexels-photo-1501189.jpeg?auto=compress&cs=tinysrgb&w=800',
  3: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=800',
  4: 'https://images.pexels.com/photos/2082090/pexels-photo-2082090.jpeg?auto=compress&cs=tinysrgb&w=800',
  5: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=800',
  6: 'https://images.pexels.com/photos/2251120/pexels-photo-2251120.jpeg?auto=compress&cs=tinysrgb&w=800',
  7: 'https://images.pexels.com/photos/3760529/pexels-photo-3760529.jpeg?auto=compress&cs=tinysrgb&w=800',
  8: 'https://images.pexels.com/photos/598159/pexels-photo-598159.jpeg?auto=compress&cs=tinysrgb&w=800',
  9: 'https://images.pexels.com/photos/162557/pebble-floor-stone-bath-162557.jpeg?auto=compress&cs=tinysrgb&w=800',
  10: 'https://images.pexels.com/photos/259950/pexels-photo-259950.jpeg?auto=compress&cs=tinysrgb&w=800',
  11: 'https://images.pexels.com/photos/1128117/pexels-photo-1128117.jpeg?auto=compress&cs=tinysrgb&w=800',
  12: 'https://images.pexels.com/photos/1090663/pexels-photo-1090663.jpeg?auto=compress&cs=tinysrgb&w=800',
  13: 'https://images.pexels.com/photos/434139/pexels-photo-434139.jpeg?auto=compress&cs=tinysrgb&w=800',
  14: 'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=800',
  15: 'https://images.pexels.com/photos/377970/pexels-photo-377970.jpeg?auto=compress&cs=tinysrgb&w=800',
  16: 'https://images.pexels.com/photos/2087187/pexels-photo-2087187.jpeg?auto=compress&cs=tinysrgb&w=800',
  17: 'https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg?auto=compress&cs=tinysrgb&w=800',
  18: 'https://images.pexels.com/photos/3126960/pexels-photo-3126960.jpeg?auto=compress&cs=tinysrgb&w=800',
};

const sampleListings: MarketplaceListing[] = [
  {
    id: '1',
    category: 'contractor',
    businessName: 'BuildRight Contractors',
    description: 'Full-service construction and renovation with 15+ years of experience in residential and commercial projects.',
    contactPhone: '+91 98765 43210',
    contactEmail: 'info@buildright.in',
    location: 'Mumbai, Maharashtra',
    websiteUrl: 'https://buildright.in',
    serviceDetails: 'Construction, Renovation, Project Management',
    estimatedPricing: '₹1,500 - ₹3,000 per sq.ft.',
    rating: 4.8,
    reviewCount: 234,
    isVerified: true,
  },
  {
    id: '2',
    category: 'contractor',
    businessName: 'Shreeji Builders',
    description: 'Specialized in structural work and large-scale commercial builds. Transparent pricing and timely delivery.',
    contactPhone: '+91 87654 32109',
    contactEmail: 'contact@shreejibuilders.in',
    location: 'Delhi NCR',
    websiteUrl: 'https://shreejibuilders.in',
    serviceDetails: 'Structural Work, Commercial Builds, Civil Work',
    estimatedPricing: '₹1,200 - ₹2,800 per sq.ft.',
    rating: 4.5,
    reviewCount: 178,
    isVerified: true,
  },
  {
    id: '3',
    category: 'designer',
    businessName: 'DesignVista Studio',
    description: 'Award-winning interior design firm specializing in modern and luxury residential spaces.',
    contactPhone: '+91 76543 21098',
    contactEmail: 'hello@designvista.in',
    location: 'Bengaluru, Karnataka',
    websiteUrl: 'https://designvista.in',
    serviceDetails: 'Interior Design, Space Planning, 3D Visualization',
    estimatedPricing: '₹500 - ₹1,200 per sq.ft.',
    rating: 4.9,
    reviewCount: 312,
    isVerified: true,
  },
  {
    id: '4',
    category: 'designer',
    businessName: 'Aesthetic Interiors',
    description: 'Boutique design studio crafting personalized spaces with a focus on sustainability and natural materials.',
    contactPhone: '+91 65432 10987',
    contactEmail: 'studio@aestheticinteriors.in',
    location: 'Hyderabad, Telangana',
    websiteUrl: 'https://aestheticinteriors.in',
    serviceDetails: 'Sustainable Design, Residential, Eco-Friendly',
    estimatedPricing: '₹400 - ₹1,000 per sq.ft.',
    rating: 4.7,
    reviewCount: 156,
    isVerified: true,
  },
  {
    id: '5',
    category: 'furniture',
    businessName: 'WoodCraft Emporium',
    description: 'Premium handcrafted furniture using solid wood and sustainable materials. Custom orders welcome.',
    contactPhone: '+91 54321 09876',
    contactEmail: 'sales@woodcraft.in',
    location: 'Jaipur, Rajasthan',
    websiteUrl: 'https://woodcraft.in',
    serviceDetails: 'Custom Furniture, Solid Wood, Modular Kits',
    estimatedPricing: '₹15,000 - ₹2,00,000 per piece',
    rating: 4.6,
    reviewCount: 198,
    isVerified: true,
  },
  {
    id: '6',
    category: 'furniture',
    businessName: 'Urban Living Co.',
    description: 'Modern and affordable furniture for urban homes. Quick delivery and assembly included.',
    contactPhone: '+91 43210 98765',
    contactEmail: 'support@urbanliving.in',
    location: 'Pune, Maharashtra',
    websiteUrl: 'https://urbanliving.in',
    serviceDetails: 'Ready-Made Furniture, Modular, Assembly',
    estimatedPricing: '₹5,000 - ₹80,000 per piece',
    rating: 4.3,
    reviewCount: 445,
    isVerified: false,
  },
  {
    id: '7',
    category: 'painter',
    businessName: 'ColorKraft Paints',
    description: 'Professional painting services with premium paints. Specialized in textured and designer finishes.',
    contactPhone: '+91 32109 87654',
    contactEmail: 'paint@colorkraft.in',
    location: 'Chennai, Tamil Nadu',
    websiteUrl: 'https://colorkraft.in',
    serviceDetails: 'Interior Painting, Textured Finishes, Waterproofing',
    estimatedPricing: '₹25 - ₹60 per sq.ft.',
    rating: 4.4,
    reviewCount: 167,
    isVerified: true,
  },
  {
    id: '8',
    category: 'painter',
    businessName: 'BrushStrokes Pro',
    description: 'Expert painters with a focus on eco-friendly and low-VOC paint options. Clean and efficient work.',
    contactPhone: '+91 21098 76543',
    contactEmail: 'info@brushstrokes.in',
    location: 'Kolkata, West Bengal',
    websiteUrl: 'https://brushstrokes.in',
    serviceDetails: 'Eco-Friendly Paints, Exterior, Interior',
    estimatedPricing: '₹20 - ₹55 per sq.ft.',
    rating: 4.2,
    reviewCount: 89,
    isVerified: false,
  },
  {
    id: '9',
    category: 'materials',
    businessName: 'StoneAge Tiles',
    description: 'Wide range of tiles, marble, and granite sourced from top quarries. Bulk discounts available.',
    contactPhone: '+91 10987 65432',
    contactEmail: 'orders@stoneagetiles.in',
    location: 'Surat, Gujarat',
    websiteUrl: 'https://stoneagetiles.in',
    serviceDetails: 'Tiles, Marble, Granite, Bulk Orders',
    estimatedPricing: '₹40 - ₹500 per sq.ft.',
    rating: 4.6,
    reviewCount: 276,
    isVerified: true,
  },
  {
    id: '10',
    category: 'materials',
    businessName: 'GreenBuild Supply',
    description: 'Sustainable building materials including recycled composites, bamboo, and eco-friendly cement.',
    contactPhone: '+91 09876 54321',
    contactEmail: 'supply@greenbuild.in',
    location: 'Indore, Madhya Pradesh',
    websiteUrl: 'https://greenbuild.in',
    serviceDetails: 'Eco-Friendly, Recycled, Bamboo, Sustainable',
    estimatedPricing: '₹50 - ₹600 per sq.ft.',
    rating: 4.5,
    reviewCount: 134,
    isVerified: true,
  },
  {
    id: '11',
    category: 'accessories',
    businessName: 'LuxeLamp Studio',
    description: 'Curated collection of designer lighting, chandeliers, and smart home lighting solutions.',
    contactPhone: '+91 98760 12345',
    contactEmail: 'light@luxelamp.in',
    location: 'Mumbai, Maharashtra',
    websiteUrl: 'https://luxelamp.in',
    serviceDetails: 'Lighting, Chandeliers, Smart Controls',
    estimatedPricing: '₹2,000 - ₹1,50,000 per piece',
    rating: 4.7,
    reviewCount: 203,
    isVerified: true,
  },
  {
    id: '12',
    category: 'accessories',
    businessName: 'DecoCraft India',
    description: 'Decorative accessories, wall art, and curated home decor items from artisans across India.',
    contactPhone: '+91 87650 23456',
    contactEmail: 'shop@decocraft.in',
    location: 'Jaipur, Rajasthan',
    websiteUrl: 'https://decocraft.in',
    serviceDetails: 'Wall Art, Decor, Handcrafted, Artisan',
    estimatedPricing: '₹500 - ₹50,000 per piece',
    rating: 4.3,
    reviewCount: 321,
    isVerified: false,
  },
  {
    id: '13',
    category: 'renovation',
    businessName: 'HomeRevive',
    description: 'Complete home renovation services from planning to execution. Modernize your living space end-to-end.',
    contactPhone: '+91 76540 34567',
    contactEmail: 'revive@homerevive.in',
    location: 'Bengaluru, Karnataka',
    websiteUrl: 'https://homerevive.in',
    serviceDetails: 'Full Renovation, Modernization, End-to-End',
    estimatedPricing: '₹800 - ₹2,000 per sq.ft.',
    rating: 4.8,
    reviewCount: 189,
    isVerified: true,
  },
  {
    id: '14',
    category: 'renovation',
    businessName: 'OfficeMakeover',
    description: 'Specialized office renovation and workspace optimization. Minimal downtime with phased execution.',
    contactPhone: '+91 65430 45678',
    contactEmail: 'makeover@officemakeover.in',
    location: 'Gurugram, Haryana',
    websiteUrl: 'https://officemakeover.in',
    serviceDetails: 'Office Renovation, Workspace Design, Phased Execution',
    estimatedPricing: '₹1,000 - ₹2,500 per sq.ft.',
    rating: 4.6,
    reviewCount: 97,
    isVerified: true,
  },
  {
    id: '15',
    category: 'renovation',
    businessName: 'Navya',
    description: 'Boutique renovation studio with a fresh approach. Blending traditional Indian elements with modern design.',
    contactPhone: '+91 54320 56789',
    contactEmail: 'hello@navya.in',
    location: 'Chennai, Tamil Nadu',
    websiteUrl: 'https://navya.in',
    serviceDetails: 'Traditional + Modern, Heritage, Custom',
    estimatedPricing: '₹700 - ₹1,800 per sq.ft.',
    rating: 4.9,
    reviewCount: 256,
    isVerified: true,
  },
  {
    id: '16',
    category: 'renovation',
    businessName: 'RenewSpace',
    description: 'Eco-conscious renovation using sustainable materials and energy-efficient upgrades for modern living.',
    contactPhone: '+91 43210 67890',
    contactEmail: 'green@renewspace.in',
    location: 'Pune, Maharashtra',
    websiteUrl: 'https://renewspace.in',
    serviceDetails: 'Eco-Renovation, Energy Efficiency, Sustainable',
    estimatedPricing: '₹900 - ₹2,200 per sq.ft.',
    rating: 4.5,
    reviewCount: 112,
    isVerified: true,
  },
  {
    id: '17',
    category: 'renovation',
    businessName: 'Heritage Restore',
    description: 'Specialists in heritage building restoration and conservation. Preserving history with modern techniques.',
    contactPhone: '+91 32100 78901',
    contactEmail: 'restore@heritagerestore.in',
    location: 'Kolkata, West Bengal',
    websiteUrl: 'https://heritagerestore.in',
    serviceDetails: 'Heritage, Restoration, Conservation, Period',
    estimatedPricing: '₹1,200 - ₹3,000 per sq.ft.',
    rating: 4.7,
    reviewCount: 74,
    isVerified: true,
  },
  {
    id: '18',
    category: 'renovation',
    businessName: 'SmartReno',
    description: 'Tech-enabled renovation with smart home integration, IoT, and automated home systems.',
    contactPhone: '+91 21000 89012',
    contactEmail: 'smart@smartreno.in',
    location: 'Hyderabad, Telangana',
    websiteUrl: 'https://smartreno.in',
    serviceDetails: 'Smart Home, IoT, Automation, Tech Integration',
    estimatedPricing: '₹1,500 - ₹3,500 per sq.ft.',
    rating: 4.4,
    reviewCount: 143,
    isVerified: false,
  },
];

const referencePhotos: Record<string, { label: string; photos: string[] }> = {
  modern: {
    label: 'Modern',
    photos: [
      'https://images.pexels.com/photos/272587/pexels-photo-272587.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/279726/pexels-photo-279726.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
  },
  traditional: {
    label: 'Traditional',
    photos: [
      'https://images.pexels.com/photos/275484/pexels-photo-275484.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/3760529/pexels-photo-3760529.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
  },
  minimalist: {
    label: 'Minimalist',
    photos: [
      'https://images.pexels.com/photos/2251120/pexels-photo-2251120.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/2082090/pexels-photo-2082090.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/1090663/pexels-photo-1090663.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
  },
  luxury: {
    label: 'Luxury',
    photos: [
      'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/3126960/pexels-photo-3126960.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
  },
  industrial: {
    label: 'Industrial',
    photos: [
      'https://images.pexels.com/photos/1501189/pexels-photo-1501189.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/377970/pexels-photo-377970.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
  },
  scandinavian: {
    label: 'Scandinavian',
    photos: [
      'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/2087187/pexels-photo-2087187.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
  },
};

type ViewMode = 'listings' | 'reference' | 'comparison';
type SortOption = 'rating' | 'reviews' | 'name';

export default function Marketplace() {
  const [viewMode, setViewMode] = useState<ViewMode>('listings');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<MarketplaceCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [selectedStyle, setSelectedStyle] = useState<string>('modern');

  const categories: MarketplaceCategory[] = ['contractor', 'designer', 'furniture', 'painter', 'materials', 'accessories', 'renovation'];

  const filteredListings = sampleListings
    .filter((listing) => {
      const matchesCategory = selectedCategory === 'all' || listing.category === selectedCategory;
      const matchesSearch =
        searchQuery === '' ||
        listing.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.serviceDetails.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
      return a.businessName.localeCompare(b.businessName);
    });

  const groupedByCategory = categories.reduce(
    (acc, cat) => {
      const items = filteredListings.filter((l) => l.category === cat);
      if (items.length > 0) acc[cat] = items;
      return acc;
    },
    {} as Record<MarketplaceCategory, MarketplaceListing[]>,
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-gray-950">Marketplace</h1>
              <p className="text-sm text-gray-500 mt-1">Find trusted vendors, contractors, and designers for your project</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('reference')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
                  viewMode === 'reference'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Image className="w-4 h-4" />
                Reference Photos
              </button>
              <button
                onClick={() => setViewMode('comparison')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
                  viewMode === 'comparison'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <IndianRupee className="w-4 h-4" />
                Price Comparison
              </button>
              <button
                onClick={() => setViewMode('listings')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
                  viewMode === 'listings'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Filter className="w-4 h-4" />
                Listings
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Reference Photo Gallery */}
        {viewMode === 'reference' && (
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 mb-6">Reference Photo Gallery</h2>
            <p className="text-sm text-gray-500 mb-6">Browse style inspirations to guide your project vision</p>

            {/* Style Tabs */}
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
              {Object.entries(referencePhotos).map(([key, { label }]) => (
                <button
                  key={key}
                  onClick={() => setSelectedStyle(key)}
                  className={`px-4 py-2 rounded-2xl text-sm font-medium whitespace-nowrap transition-all ${
                    selectedStyle === key
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Photo Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {referencePhotos[selectedStyle]?.photos.map((photo, index) => (
                <div
                  key={index}
                  className="group relative rounded-2xl overflow-hidden shadow-sm bg-white"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={photo}
                      alt={`${referencePhotos[selectedStyle].label} inspiration ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="text-white">
                      <p className="font-semibold text-sm">{referencePhotos[selectedStyle].label} Style</p>
                      <p className="text-xs opacity-80">Inspiration {index + 1}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Price Comparison View */}
        {viewMode === 'comparison' && (
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 mb-6">Price Comparison</h2>
            <p className="text-sm text-gray-500 mb-8">Compare pricing across vendors in each category</p>

            {Object.entries(groupedByCategory).map(([category, listings]) => (
              <div key={category} className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-teal-600">{categoryIcons[category as MarketplaceCategory]}</span>
                  <h3 className="text-lg font-extrabold text-gray-900">{categoryLabels[category as MarketplaceCategory]}</h3>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                    {listings.length} vendor{listings.length !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="divide-y divide-gray-100">
                    {listings.map((listing) => (
                      <div
                        key={listing.id}
                        className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors"
                      >
                        <img
                          src={listingImages[parseInt(listing.id)]}
                          alt={listing.businessName}
                          className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-extrabold text-gray-900 truncate">{listing.businessName}</h4>
                            {listing.isVerified && (
                              <Shield className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-gray-500 truncate">{listing.location}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                            <span className="text-xs font-medium text-gray-700">{listing.rating}</span>
                            <span className="text-xs text-gray-400">({listing.reviewCount})</span>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="flex items-center gap-1 text-sm font-semibold text-teal-600">
                            <IndianRupee className="w-3.5 h-3.5" />
                            <span className="text-xs">{listing.estimatedPricing.replace('₹', '')}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {Object.keys(groupedByCategory).length === 0 && (
              <div className="text-center py-16">
                <Filter className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-sm">No vendors found for comparison</p>
              </div>
            )}
          </div>
        )}

        {/* Listings View */}
        {viewMode === 'listings' && (
          <div>
            {/* Search Bar and Sort */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search vendors, services, or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-4 py-2.5 rounded-2xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent cursor-pointer"
              >
                <option value="rating">Sort by Rating</option>
                <option value="reviews">Sort by Reviews</option>
                <option value="name">Sort by Name</option>
              </select>
            </div>

            {/* Category Tabs */}
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-2xl text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-sm font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {categoryIcons[cat]}
                  {categoryLabels[cat]}
                </button>
              ))}
            </div>

            {/* Listing Cards */}
            {filteredListings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredListings.map((listing) => (
                  <div
                    key={listing.id}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300"
                  >
                    {/* Cover Photo */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={listingImages[parseInt(listing.id)]}
                        alt={listing.businessName}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      {/* Category Badge */}
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700 shadow-sm">
                          {categoryIcons[listing.category]}
                          {categoryLabels[listing.category]}
                        </span>
                      </div>
                      {/* Rating Overlay */}
                      <div className="absolute top-3 right-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm text-xs font-medium text-white">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          {listing.rating}
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-4">
                      {/* Business Name and Verified */}
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3 className="text-sm font-extrabold text-gray-900 leading-tight">{listing.businessName}</h3>
                        {listing.isVerified && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-blue-50 text-[10px] font-medium text-blue-600 flex-shrink-0">
                            <Shield className="w-3 h-3" />
                            Verified
                          </span>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-xs text-gray-500 mb-3 line-clamp-2">{listing.description}</p>

                      {/* Location */}
                      <div className="flex items-center gap-1 mb-2">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-xs text-gray-500">{listing.location}</span>
                      </div>

                      {/* Pricing */}
                      <div className="flex items-center gap-1 mb-2">
                        <IndianRupee className="w-3.5 h-3.5 text-teal-500" />
                        <span className="text-xs font-medium text-teal-600">{listing.estimatedPricing}</span>
                      </div>

                      {/* Review Count */}
                      <div className="flex items-center gap-1 mb-3">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-xs text-gray-500">{listing.reviewCount} reviews</span>
                      </div>

                      {/* Service Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {listing.serviceDetails.split(', ').map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2 py-0.5 rounded-full bg-gray-100 text-[10px] font-medium text-gray-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-2 border-t border-gray-100">
                        <a
                          href={`tel:${listing.contactPhone}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-teal-600 text-white text-xs font-medium hover:bg-teal-700 transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          Call
                        </a>
                        <a
                          href={`mailto:${listing.contactEmail}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 text-xs font-medium hover:bg-gray-50 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          Email
                        </a>
                        <a
                          href={listing.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 text-xs font-medium hover:bg-gray-50 transition-colors"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          Website
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="text-center py-20">
                <Search className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                <h3 className="text-lg font-extrabold text-gray-900 mb-2">No vendors found</h3>
                <p className="text-sm text-gray-500 mb-6">Try adjusting your search or category filter</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
