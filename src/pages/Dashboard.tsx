import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { Plus, Heart, Clock, Trash2, Hop as Home, Building2, Briefcase, GraduationCap, ShoppingBag, UtensilsCrossed, Heart as HeartIcon, Warehouse, Sparkles } from 'lucide-react';

const styleThumbnails: Record<string, string> = {
  modern: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=400',
  traditional: 'https://images.pexels.com/photos/2088125/pexels-photo-2088125.jpeg?auto=compress&cs=tinysrgb&w=400',
  minimalist: 'https://images.pexels.com/photos/1501185/pexels-photo-1501185.jpeg?auto=compress&cs=tinysrgb&w=400',
  luxury: 'https://images.pexels.com/photos/3807688/pexels-photo-3807688.jpeg?auto=compress&cs=tinysrgb&w=400',
  industrial: 'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=400',
  scandinavian: 'https://images.pexels.com/photos/6287584/pexels-photo-6287584.jpeg?auto=compress&cs=tinysrgb&w=400',
};

const spaceIcons: Record<string, React.ReactNode> = {
  home: <Home className="w-4 h-4" />,
  apartment: <Building2 className="w-4 h-4" />,
  office: <Briefcase className="w-4 h-4" />,
  school: <GraduationCap className="w-4 h-4" />,
  shop: <ShoppingBag className="w-4 h-4" />,
  restaurant: <UtensilsCrossed className="w-4 h-4" />,
  clinic: <HeartIcon className="w-4 h-4" />,
  warehouse: <Warehouse className="w-4 h-4" />,
};

interface Design {
  id: string;
  name: string;
  space_type: string;
  style: string;
  area: number;
  estimated_budget: number;
  is_favorite: boolean;
  created_at: string;
  user_id: string;
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [designs, setDesigns] = useState<Design[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      fetchDesigns();
    }
  }, [user]);

  const fetchDesigns = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('designs')
      .select('*')
      .eq('user_id', user!.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching designs:', error);
    } else {
      setDesigns(data || []);
    }
    setLoading(false);
  };

  const toggleFavorite = async (design: Design) => {
    const newValue = !design.is_favorite;
    setDesigns(prev =>
      prev.map(d => (d.id === design.id ? { ...d, is_favorite: newValue } : d))
    );

    const { error } = await supabase
      .from('designs')
      .update({ is_favorite: newValue })
      .eq('id', design.id);

    if (error) {
      console.error('Error updating favorite:', error);
      setDesigns(prev =>
        prev.map(d => (d.id === design.id ? { ...d, is_favorite: !newValue } : d))
      );
    }
  };

  const deleteDesign = async (id: string) => {
    setDeletingId(id);
    const { error } = await supabase.from('designs').delete().eq('id', id);

    if (error) {
      console.error('Error deleting design:', error);
    } else {
      setDesigns(prev => prev.filter(d => d.id !== id));
    }
    setDeletingId(null);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatBudget = (budget: number) => {
    if (budget >= 10000000) return `₹${(budget / 10000000).toFixed(1)} Cr`;
    if (budget >= 100000) return `₹${(budget / 100000).toFixed(1)} L`;
    return `₹${budget.toLocaleString('en-IN')}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900">My Designs</h1>
          <p className="text-slate-500 mt-1">
            {designs.length} {designs.length === 1 ? 'design' : 'designs'} saved
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/gallery')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:shadow-sm transition-all"
          >
            <Sparkles className="w-4 h-4" />
            Browse Gallery
          </button>
          <button
            onClick={() => navigate('/new')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-teal-500 to-blue-600 text-white hover:shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" />
            New Design
          </button>
        </div>
      </div>

      {/* Designs Grid */}
      {designs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {designs.map(design => (
            <div
              key={design.id}
              onClick={() => navigate(`/editor/${design.id}`)}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all overflow-hidden cursor-pointer group"
            >
              {/* Thumbnail */}
              <div className="h-44 relative overflow-hidden">
                <img
                  src={styleThumbnails[design.style] || styleThumbnails.modern}
                  alt={design.style}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Style Badge */}
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-xs font-medium text-slate-700 capitalize">
                  {design.style}
                </span>

                {/* Favorite Toggle */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(design);
                  }}
                  className={`absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center backdrop-blur-sm transition-all ${
                    design.is_favorite
                      ? 'bg-rose-500/90 text-white'
                      : 'bg-white/80 text-white hover:text-rose-400'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${design.is_favorite ? 'fill-current' : ''}`} />
                </button>

                {/* Design Name */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-bold text-white text-lg leading-tight truncate">{design.name}</h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4">
                <div className="flex items-center gap-4 mb-3 text-sm text-slate-600">
                  <div className="flex items-center gap-1.5 capitalize">
                    {spaceIcons[design.space_type] || <Home className="w-4 h-4" />}
                    {design.space_type}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-400">{design.area}</span>
                    <span className="text-slate-400">sq ft</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500">
                    {formatBudget(design.estimated_budget)}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    {formatDate(design.created_at)}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteDesign(design.id);
                    }}
                    disabled={deletingId === design.id}
                    className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {deletingId === design.id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
            <Sparkles className="w-10 h-10 text-slate-300" />
          </div>
          <h2 className="text-xl font-semibold text-slate-700 mb-2">No designs yet</h2>
          <p className="text-slate-400 max-w-md mb-8">
            Start creating beautiful interior designs for your spaces. Choose a style, define your space, and let AI bring your vision to life.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/new')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-teal-500 to-blue-600 text-white hover:shadow-lg transition-all"
            >
              <Plus className="w-4 h-4" />
              Create Your First Design
            </button>
            <button
              onClick={() => navigate('/gallery')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:shadow-sm transition-all"
            >
              <Sparkles className="w-4 h-4" />
              Browse Gallery
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
