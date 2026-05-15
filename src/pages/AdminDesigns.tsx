import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Trash2, CreditCard as Edit3, Star, StarOff, Image, X, Save, Upload, Eye, Search, ListFilter as Filter } from 'lucide-react';

interface AdminDesign {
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
  sort_order: number;
  created_at: string;
}

const categories = ['living-room', 'bedroom', 'kitchen', 'bathroom', 'dining', 'puja-room', 'courtyard', 'office', 'shop', 'renovation'];
const styles = ['modern', 'traditional', 'minimalist', 'luxury', 'industrial', 'scandinavian'];
const cultureTags = ['rajasthani', 'keralite', 'bengali', 'punjabi', 'gujarati', 'marathi', 'south-indian', 'mughal', 'contemporary', ''];

const emptyForm = {
  title: '',
  description: '',
  category: 'living-room',
  style: 'modern',
  culture_tag: '',
  image_url: '',
  gallery_urls: [] as string[],
  area_sqft: 200,
  estimated_budget: '',
  color_palette: [] as string[],
  is_featured: false,
  sort_order: 0,
};

export default function AdminDesigns() {
  const { user } = useAuth();
  const [designs, setDesigns] = useState<AdminDesign[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [galleryInput, setGalleryInput] = useState('');
  const [colorInput, setColorInput] = useState('#000000');
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchDesigns();
  }, []);

  const fetchDesigns = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('admin_designs')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      console.error('Error fetching designs:', error);
    } else {
      setDesigns((data || []).map((d: any) => ({
        ...d,
        gallery_urls: Array.isArray(d.gallery_urls) ? d.gallery_urls : [],
        color_palette: Array.isArray(d.color_palette) ? d.color_palette : [],
      })));
    }
    setLoading(false);
  };

  const handleSave = async () => {
    if (!form.title || !form.image_url) return;
    setSaving(true);

    const payload = {
      title: form.title,
      description: form.description,
      category: form.category,
      style: form.style,
      culture_tag: form.culture_tag,
      image_url: form.image_url,
      gallery_urls: form.gallery_urls,
      area_sqft: form.area_sqft,
      estimated_budget: form.estimated_budget,
      color_palette: form.color_palette,
      is_featured: form.is_featured,
      sort_order: form.sort_order,
      created_by: user?.id,
    };

    if (editingId) {
      const { error } = await supabase
        .from('admin_designs')
        .update({ ...payload, updated_at: new Date().toISOString() })
        .eq('id', editingId);
      if (error) console.error('Update error:', error);
    } else {
      const { error } = await supabase
        .from('admin_designs')
        .insert(payload);
      if (error) console.error('Insert error:', error);
    }

    setSaving(false);
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    fetchDesigns();
  };

  const handleEdit = (design: AdminDesign) => {
    setEditingId(design.id);
    setForm({
      title: design.title,
      description: design.description || '',
      category: design.category,
      style: design.style,
      culture_tag: design.culture_tag || '',
      image_url: design.image_url,
      gallery_urls: design.gallery_urls || [],
      area_sqft: design.area_sqft || 0,
      estimated_budget: design.estimated_budget || '',
      color_palette: design.color_palette || [],
      is_featured: design.is_featured,
      sort_order: design.sort_order || 0,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this design? This cannot be undone.')) return;
    await supabase.from('admin_designs').delete().eq('id', id);
    fetchDesigns();
  };

  const toggleFeatured = async (design: AdminDesign) => {
    await supabase
      .from('admin_designs')
      .update({ is_featured: !design.is_featured })
      .eq('id', design.id);
    fetchDesigns();
  };

  const addGalleryUrl = () => {
    if (galleryInput.trim()) {
      setForm(prev => ({ ...prev, gallery_urls: [...prev.gallery_urls, galleryInput.trim()] }));
      setGalleryInput('');
    }
  };

  const removeGalleryUrl = (index: number) => {
    setForm(prev => ({ ...prev, gallery_urls: prev.gallery_urls.filter((_, i) => i !== index) }));
  };

  const addColor = () => {
    if (form.color_palette.length < 8) {
      setForm(prev => ({ ...prev, color_palette: [...prev.color_palette, colorInput] }));
    }
  };

  const removeColor = (index: number) => {
    setForm(prev => ({ ...prev, color_palette: prev.color_palette.filter((_, i) => i !== index) }));
  };

  const filtered = designs
    .filter(d => filterCat === 'all' || d.category === filterCat)
    .filter(d =>
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.culture_tag?.toLowerCase().includes(search.toLowerCase()) ||
      d.style.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900">Admin Design Gallery</h1>
          <p className="text-slate-500 mt-1">Add, edit, and manage reference designs for users</p>
        </div>
        <button
          onClick={() => { setForm(emptyForm); setEditingId(null); setShowForm(true); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl font-medium shadow-sm hover:shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Design
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by title, culture, style..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterCat}
            onChange={e => setFilterCat(e.target.value)}
            className="px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:ring-2 focus:ring-teal-500/50"
          >
            <option value="all">All Categories</option>
            {categories.map(c => (
              <option key={c} value={c}>{c.replace('-', ' ')}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-8 pb-8 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-extrabold text-slate-900">{editingId ? 'Edit Design' : 'Add New Design'}</h2>
              <button onClick={() => { setShowForm(false); setEditingId(null); }} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Title *</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={e => setForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Rajasthani Haveli Living Room"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Category *</label>
                  <select
                    value={form.category}
                    onChange={e => setForm(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500/50"
                  >
                    {categories.map(c => (
                      <option key={c} value={c}>{c.replace('-', ' ')}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Description</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe the design, its cultural inspiration, and key features..."
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500/50 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Style *</label>
                  <select
                    value={form.style}
                    onChange={e => setForm(prev => ({ ...prev, style: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500/50"
                  >
                    {styles.map(s => (
                      <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Culture Tag</label>
                  <select
                    value={form.culture_tag}
                    onChange={e => setForm(prev => ({ ...prev, culture_tag: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500/50"
                  >
                    <option value="">None</option>
                    {cultureTags.filter(c => c).map(c => (
                      <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Main Image URL *</label>
                <input
                  type="text"
                  value={form.image_url}
                  onChange={e => setForm(prev => ({ ...prev, image_url: e.target.value }))}
                  placeholder="https://images.pexels.com/photos/..."
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500/50"
                />
                {form.image_url && (
                  <div className="mt-2 h-32 rounded-lg overflow-hidden border border-slate-200">
                    <img src={form.image_url} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Gallery Images</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={galleryInput}
                    onChange={e => setGalleryInput(e.target.value)}
                    placeholder="Paste image URL and click Add"
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500/50"
                  />
                  <button onClick={addGalleryUrl} className="px-3 py-2 bg-teal-50 text-teal-600 rounded-lg text-sm font-medium hover:bg-teal-100">
                    Add
                  </button>
                </div>
                {form.gallery_urls.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {form.gallery_urls.map((url, i) => (
                      <div key={i} className="relative flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border border-slate-200 group">
                        <img src={url} alt="" className="w-full h-full object-cover" />
                        <button
                          onClick={() => removeGalleryUrl(i)}
                          className="absolute top-0.5 right-0.5 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Area (sq ft)</label>
                  <input
                    type="number"
                    value={form.area_sqft}
                    onChange={e => setForm(prev => ({ ...prev, area_sqft: Number(e.target.value) }))}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Budget Range</label>
                  <input
                    type="text"
                    value={form.estimated_budget}
                    onChange={e => setForm(prev => ({ ...prev, estimated_budget: e.target.value }))}
                    placeholder="₹5,00,000-8,00,000"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Sort Order</label>
                  <input
                    type="number"
                    value={form.sort_order}
                    onChange={e => setForm(prev => ({ ...prev, sort_order: Number(e.target.value) }))}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Color Palette</label>
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="color"
                    value={colorInput}
                    onChange={e => setColorInput(e.target.value)}
                    className="w-8 h-8 rounded border border-slate-200 cursor-pointer"
                  />
                  <button onClick={addColor} className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium hover:bg-slate-200">
                    Add Color
                  </button>
                  {form.color_palette.length > 0 && (
                    <div className="flex gap-1.5 ml-2">
                      {form.color_palette.map((color, i) => (
                        <div key={i} className="relative group">
                          <div className="w-7 h-7 rounded-lg border border-slate-200" style={{ backgroundColor: color }} />
                          <button
                            onClick={() => removeColor(i)}
                            className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-2 h-2" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setForm(prev => ({ ...prev, is_featured: !prev.is_featured }))}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    form.is_featured ? 'bg-amber-50 text-amber-600 border border-amber-200' : 'bg-slate-50 text-slate-500 border border-slate-200'
                  }`}
                >
                  {form.is_featured ? <Star className="w-4 h-4 fill-current" /> : <StarOff className="w-4 h-4" />}
                  Featured
                </button>
              </div>

              <div className="flex gap-3 pt-3 border-t border-slate-100">
                <button
                  onClick={() => { setShowForm(false); setEditingId(null); }}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving || !form.title || !form.image_url}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white text-sm font-medium hover:shadow-md transition-all disabled:opacity-50"
                >
                  {saving ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      {editingId ? 'Update' : 'Save'} Design
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Designs Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-2 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(design => (
            <div key={design.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden group">
              <div className="h-44 relative overflow-hidden">
                <img
                  src={design.image_url}
                  alt={design.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-md text-xs font-medium text-slate-700 capitalize">
                    {design.category.replace('-', ' ')}
                  </span>
                  {design.culture_tag && (
                    <span className="px-2 py-1 bg-amber-500/90 backdrop-blur-sm rounded-md text-xs font-medium text-white capitalize">
                      {design.culture_tag}
                    </span>
                  )}
                </div>
                <div className="absolute top-3 right-3">
                  <button
                    onClick={() => toggleFeatured(design)}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center backdrop-blur-sm transition-all ${
                      design.is_featured ? 'bg-amber-500/90 text-white' : 'bg-white/80 text-slate-400 hover:text-amber-500'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${design.is_featured ? 'fill-current' : ''}`} />
                  </button>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-semibold text-white text-lg leading-tight">{design.title}</h3>
                </div>
              </div>

              <div className="p-4">
                <p className="text-sm text-slate-600 line-clamp-2 mb-3">{design.description}</p>

                <div className="flex items-center gap-3 mb-3 text-xs text-slate-500">
                  <span className="capitalize">{design.style}</span>
                  <span className="text-slate-300">|</span>
                  <span>{design.area_sqft} sq ft</span>
                  {design.estimated_budget && (
                    <>
                      <span className="text-slate-300">|</span>
                      <span className="font-medium text-teal-600">{design.estimated_budget}</span>
                    </>
                  )}
                </div>

                {design.color_palette?.length > 0 && (
                  <div className="flex gap-1.5 mb-3">
                    {design.color_palette.slice(0, 6).map((color, i) => (
                      <div key={i} className="w-5 h-5 rounded-md border border-slate-200" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                )}

                {design.gallery_urls?.length > 0 && (
                  <div className="flex gap-1.5 mb-3 overflow-x-auto">
                    {design.gallery_urls.slice(0, 3).map((url, i) => (
                      <img key={i} src={url} alt="" className="w-12 h-10 rounded-md object-cover border border-slate-100" />
                    ))}
                    {design.gallery_urls.length > 3 && (
                      <div className="w-12 h-10 rounded-md bg-slate-100 flex items-center justify-center text-xs text-slate-500 font-medium">
                        +{design.gallery_urls.length - 3}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-2 pt-3 border-t border-slate-50">
                  <button
                    onClick={() => handleEdit(design)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-50 text-slate-600 text-sm hover:bg-slate-100 transition-all"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(design.id)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-red-50 text-red-600 text-sm hover:bg-red-100 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="text-center py-16">
          <Image className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">No designs found. Add your first reference design!</p>
        </div>
      )}
    </div>
  );
}
