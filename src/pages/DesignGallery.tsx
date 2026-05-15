import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useDesign } from '../contexts/DesignContext';
import { Search, Star, MapPin, Eye, Heart, ArrowRight, ListFilter as Filter, Sparkles, ChevronLeft, ChevronRight, X, IndianRupee, Ruler, Palette } from 'lucide-react';

interface GalleryDesign {
  id: string;
  title: string;
  description: string;
  category: string;
  style: string;
  culture_tag: string;
  image_url: string;
  gallery_urls: string[];
  area_sqft: number;
  estimated_budget: string;
  color_palette: string[];
  is_featured: boolean;
}

const categories = ['all', 'living-room', 'bedroom', 'kitchen', 'bathroom', 'dining', 'puja-room', 'courtyard', 'office', 'shop', 'renovation'];
const cultureFilters = ['all', 'rajasthani', 'keralite', 'bengali', 'punjabi', 'gujarati', 'marathi', 'south-indian', 'mughal', 'contemporary'];

export default function DesignGallery() {
  const navigate = useNavigate();
  const { setSpaceInput, setGeneratedDesigns } = useDesign();
  const [designs, setDesigns] = useState<GalleryDesign[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeCulture, setActiveCulture] = useState('all');
  const [showFeatured, setShowFeatured] = useState(false);
  const [selectedDesign, setSelectedDesign] = useState<GalleryDesign | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('gallery_favorites');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch { return new Set(); }
  });

  useEffect(() => {
    fetchDesigns();
  }, []);

  const fetchDesigns = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('admin_designs')
      .select('*')
      .order('is_featured', { ascending: false })
      .order('sort_order', { ascending: true });

    if (error) {
      console.error('Error:', error);
    } else {
      setDesigns((data || []).map((d: any) => ({
        ...d,
        gallery_urls: Array.isArray(d.gallery_urls) ? d.gallery_urls : [],
        color_palette: Array.isArray(d.color_palette) ? d.color_palette : [],
      })));
    }
    setLoading(false);
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem('gallery_favorites', JSON.stringify([...next]));
      return next;
    });
  };

  const handleUseDesign = (design: GalleryDesign) => {
    setSpaceInput({
      name: design.title,
      spaceType: design.category === 'office' ? 'office' : design.category === 'shop' ? 'shop' : design.category === 'renovation' ? 'home' : 'home',
      area: design.area_sqft || 500,
      length: Math.round(Math.sqrt(design.area_sqft || 500) * 1.2),
      width: Math.round(Math.sqrt(design.area_sqft || 500) * 0.8),
      location: '',
      floors: 1,
      rooms: 3,
      purpose: design.category === 'renovation' ? 'full-renovation' : '',
      style: design.style as any,
      budgetTier: 'medium',
      sustainabilityMode: false,
    });
    navigate('/new');
  };

  const filtered = designs
    .filter(d => activeCategory === 'all' || d.category === activeCategory)
    .filter(d => activeCulture === 'all' || d.culture_tag === activeCulture)
    .filter(d => showFeatured ? d.is_featured : true)
    .filter(d =>
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.description?.toLowerCase().includes(search.toLowerCase()) ||
      d.culture_tag?.toLowerCase().includes(search.toLowerCase()) ||
      d.style.toLowerCase().includes(search.toLowerCase())
    );

  const openDetail = (design: GalleryDesign) => {
    setSelectedDesign(design);
    setGalleryIndex(0);
  };

  const allPhotos = selectedDesign
    ? [selectedDesign.image_url, ...(selectedDesign.gallery_urls || [])]
    : [];

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900">Design Gallery</h1>
        <p className="text-slate-500 mt-1">Browse curated reference designs with Indian cultural inspiration. Select one to customize or use as-is.</p>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search designs, styles, culture..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition"
          />
        </div>
        <button
          onClick={() => setShowFeatured(!showFeatured)}
          className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
            showFeatured
              ? 'bg-amber-50 text-amber-600 border border-amber-200'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Star className="w-4 h-4" />
          Featured Only
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all capitalize ${
              activeCategory === cat
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat === 'all' ? 'All' : cat.replace('-', ' ')}
          </button>
        ))}
      </div>

      {/* Culture Filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {cultureFilters.map(culture => (
          <button
            key={culture}
            onClick={() => setActiveCulture(culture)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all capitalize ${
              activeCulture === culture
                ? 'bg-amber-500 text-white shadow-sm'
                : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200'
            }`}
          >
            {culture === 'all' ? 'All Cultures' : culture}
          </button>
        ))}
      </div>

      {/* Designs Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-2 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(design => (
            <div key={design.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all overflow-hidden group cursor-pointer" onClick={() => openDetail(design)}>
              <div className="h-52 relative overflow-hidden">
                <img
                  src={design.image_url}
                  alt={design.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                  <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-md text-xs font-medium text-slate-700 capitalize">
                    {design.category.replace('-', ' ')}
                  </span>
                  {design.culture_tag && (
                    <span className="px-2 py-1 bg-amber-500/90 backdrop-blur-sm rounded-md text-xs font-medium text-white capitalize">
                      {design.culture_tag}
                    </span>
                  )}
                  {design.is_featured && (
                    <span className="px-2 py-1 bg-teal-500/90 backdrop-blur-sm rounded-md text-xs font-medium text-white flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" /> Featured
                    </span>
                  )}
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(design.id); }}
                  className={`absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center backdrop-blur-sm transition-all ${
                    favorites.has(design.id) ? 'bg-rose-500/90 text-white' : 'bg-white/80 text-white hover:text-rose-400'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${favorites.has(design.id) ? 'fill-current' : ''}`} />
                </button>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-bold text-white text-lg leading-tight">{design.title}</h3>
                  <p className="text-white/70 text-xs capitalize mt-0.5">{design.style} style</p>
                </div>
              </div>

              <div className="p-4">
                <p className="text-sm text-slate-600 line-clamp-2 mb-3">{design.description}</p>

                <div className="flex items-center gap-3 mb-3 text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <Ruler className="w-3.5 h-3.5" />
                    {design.area_sqft} sq ft
                  </div>
                  {design.estimated_budget && (
                    <div className="flex items-center gap-1">
                      <IndianRupee className="w-3.5 h-3.5" />
                      {design.estimated_budget}
                    </div>
                  )}
                </div>

                {design.color_palette?.length > 0 && (
                  <div className="flex items-center gap-1.5 mb-3">
                    <Palette className="w-3.5 h-3.5 text-slate-400" />
                    {design.color_palette.slice(0, 6).map((color, i) => (
                      <div key={i} className="w-5 h-5 rounded-md border border-slate-200" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                )}

                <button
                  onClick={(e) => { e.stopPropagation(); handleUseDesign(design); }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white text-sm font-medium hover:shadow-md transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  Use This Design
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="text-center py-16">
          <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">No designs found matching your filters</p>
        </div>
      )}

      {/* Detail Modal */}
      {selectedDesign && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center pt-4 pb-8 overflow-y-auto" onClick={() => setSelectedDesign(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden" onClick={e => e.stopPropagation()}>
            {/* Image Gallery */}
            <div className="relative h-72 lg:h-96 bg-slate-100">
              <img
                src={allPhotos[galleryIndex] || selectedDesign.image_url}
                alt={selectedDesign.title}
                className="w-full h-full object-cover"
              />
              {allPhotos.length > 1 && (
                <>
                  <button
                    onClick={() => setGalleryIndex(i => (i - 1 + allPhotos.length) % allPhotos.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all"
                  >
                    <ChevronLeft className="w-5 h-5 text-slate-700" />
                  </button>
                  <button
                    onClick={() => setGalleryIndex(i => (i + 1) % allPhotos.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all"
                  >
                    <ChevronRight className="w-5 h-5 text-slate-700" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {allPhotos.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setGalleryIndex(i)}
                        className={`w-2 h-2 rounded-full transition-all ${i === galleryIndex ? 'bg-white w-6' : 'bg-white/50'}`}
                      />
                    ))}
                  </div>
                </>
              )}
              <button
                onClick={() => setSelectedDesign(null)}
                className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all"
              >
                <X className="w-4 h-4 text-slate-700" />
              </button>
              <div className="absolute top-3 left-3 flex gap-1.5">
                <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-xs font-medium text-slate-700 capitalize">
                  {selectedDesign.category.replace('-', ' ')}
                </span>
                {selectedDesign.culture_tag && (
                  <span className="px-2.5 py-1 bg-amber-500/90 backdrop-blur-sm rounded-lg text-xs font-medium text-white capitalize">
                    {selectedDesign.culture_tag}
                  </span>
                )}
              </div>
            </div>

            <div className="p-6">
              <h2 className="text-xl font-extrabold text-slate-900 mb-2">{selectedDesign.title}</h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">{selectedDesign.description}</p>

              <div className="grid grid-cols-3 gap-4 mb-5">
                <div className="text-center p-3 bg-slate-50 rounded-xl">
                  <Ruler className="w-4 h-4 text-slate-400 mx-auto mb-1" />
                  <p className="text-xs text-slate-500">Area</p>
                  <p className="text-sm font-semibold text-slate-900">{selectedDesign.area_sqft} sq ft</p>
                </div>
                <div className="text-center p-3 bg-slate-50 rounded-xl">
                  <Eye className="w-4 h-4 text-slate-400 mx-auto mb-1" />
                  <p className="text-xs text-slate-500">Style</p>
                  <p className="text-sm font-semibold text-slate-900 capitalize">{selectedDesign.style}</p>
                </div>
                <div className="text-center p-3 bg-slate-50 rounded-xl">
                  <IndianRupee className="w-4 h-4 text-slate-400 mx-auto mb-1" />
                  <p className="text-xs text-slate-500">Budget</p>
                  <p className="text-sm font-semibold text-slate-900">{selectedDesign.estimated_budget || 'N/A'}</p>
                </div>
              </div>

              {selectedDesign.color_palette?.length > 0 && (
                <div className="mb-5">
                  <p className="text-xs font-medium text-slate-500 mb-2">Color Palette</p>
                  <div className="flex gap-2">
                    {selectedDesign.color_palette.map((color, i) => (
                      <div key={i} className="flex flex-col items-center gap-1">
                        <div className="w-10 h-10 rounded-xl border border-slate-200 shadow-sm" style={{ backgroundColor: color }} />
                        <span className="text-[10px] text-slate-400">{color}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => { setSelectedDesign(null); toggleFavorite(selectedDesign.id); }}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                    favorites.has(selectedDesign.id)
                      ? 'bg-rose-50 text-rose-600 border border-rose-200'
                      : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${favorites.has(selectedDesign.id) ? 'fill-current' : ''}`} />
                  {favorites.has(selectedDesign.id) ? 'Saved' : 'Save'}
                </button>
                <button
                  onClick={() => { setSelectedDesign(null); handleUseDesign(selectedDesign); }}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white font-medium hover:shadow-lg transition-all"
                >
                  <Sparkles className="w-5 h-5" />
                  Use This Design
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
