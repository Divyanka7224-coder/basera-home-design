import { useDesign } from '../contexts/DesignContext';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  Eye,
  Palette,
  Ruler,
  DollarSign,
  Leaf,
  ArrowRight,
  Image,
} from 'lucide-react';

const styleReferenceImages: Record<string, string[]> = {
  modern: [
    'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/276655/pexels-photo-276655.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1128553/pexels-photo-1128553.jpeg?auto=compress&cs=tinysrgb&w=400',
  ],
  traditional: [
    'https://images.pexels.com/photos/2088125/pexels-photo-2088125.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/3797661/pexels-photo-3797661.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=400',
  ],
  minimalist: [
    'https://images.pexels.com/photos/1501185/pexels-photo-1501185.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/276655/pexels-photo-276655.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1125136/pexels-photo-1125136.jpeg?auto=compress&cs=tinysrgb&w=400',
  ],
  luxury: [
    'https://images.pexels.com/photos/3807688/pexels-photo-3807688.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4005638/pexels-photo-4005638.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=400',
  ],
  industrial: [
    'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4340145/pexels-photo-4340145.jpeg?auto=compress&cs=tinysrgb&w=400',
  ],
  scandinavian: [
    'https://images.pexels.com/photos/6287584/pexels-photo-6287584.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4039540/pexels-photo-4039540.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1545526/pexels-photo-1545526.jpeg?auto=compress&cs=tinysrgb&w=400',
  ],
};

function MiniFloorPlan({ rooms }: { rooms: { x: number; y: number; width: number; height: number; color: string; name: string }[] }) {
  const viewBoxW = 200;
  const viewBoxH = 150;

  return (
    <svg viewBox={`0 0 ${viewBoxW} ${viewBoxH}`} className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      <rect x="0" y="0" width={viewBoxW} height={viewBoxH} fill="#f8fafc" rx="4" />
      {rooms.map((room, i) => (
        <g key={i}>
          <rect
            x={room.x}
            y={room.y}
            width={room.width}
            height={room.height}
            fill={room.color}
            fillOpacity={0.35}
            stroke={room.color}
            strokeWidth={1}
            rx={2}
          />
          <text
            x={room.x + room.width / 2}
            y={room.y + room.height / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={7}
            fill="#334155"
            fontWeight={500}
          >
            {room.name}
          </text>
        </g>
      ))}
      <rect x="0" y="0" width={viewBoxW} height={viewBoxH} fill="none" stroke="#e2e8f0" strokeWidth={1.5} rx={4} />
    </svg>
  );
}

export default function DesignResults() {
  const navigate = useNavigate();
  const { generatedDesigns, setCurrentDesign } = useDesign();

  if (generatedDesigns.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-4">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
          <Image className="w-8 h-8 text-slate-400" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-900 mb-2">No Designs Yet</h2>
        <p className="text-slate-500 text-center mb-6 max-w-md">
          Start by describing your space and preferences to generate AI-powered design options.
        </p>
        <button
          onClick={() => navigate('/new')}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white font-medium hover:shadow-lg transition-all"
        >
          Create New Design
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const firstStyle = generatedDesigns[0].style;
  const referencePhotos = styleReferenceImages[firstStyle] || styleReferenceImages.modern;

  const handleSelect = (design: typeof generatedDesigns[number]) => {
    setCurrentDesign(design);
    navigate('/editor');
  };

  const formatBudget = (amount: number) => {
    if (amount >= 10000000) return `${(amount / 10000000).toFixed(1)} Cr`;
    if (amount >= 100000) return `${(amount / 100000).toFixed(1)} L`;
    return amount.toLocaleString('en-IN');
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Reference Photos */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Eye className="w-5 h-5 text-teal-600" />
          <h2 className="text-lg font-extrabold text-slate-900">Reference Photos</h2>
          <span className="px-2 py-0.5 bg-teal-50 text-teal-700 rounded-md text-xs font-medium capitalize">
            {firstStyle}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {referencePhotos.map((url, i) => (
            <div key={i} className="relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group">
              <img
                src={url}
                alt={`${firstStyle} reference ${i + 1}`}
                className="w-full h-40 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          ))}
        </div>
      </div>

      {/* Design Cards */}
      <div className="flex items-center gap-2 mb-4">
        <Check className="w-5 h-5 text-teal-600" />
        <h2 className="text-lg font-extrabold text-slate-900">Generated Designs</h2>
        <span className="ml-auto text-sm text-slate-500">{generatedDesigns.length} option{generatedDesigns.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {generatedDesigns.map((design) => (
          <div
            key={design.id || design.name}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col"
          >
            {/* Floor Plan Preview */}
            <div className="h-44 bg-slate-50 p-3 flex items-center justify-center">
              <MiniFloorPlan rooms={design.rooms} />
            </div>

            {/* Card Body */}
            <div className="p-4 flex flex-col flex-1">
              {/* Badges */}
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-xs font-medium capitalize">
                  {design.style}
                </span>
                {design.sustainabilityMode && (
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium flex items-center gap-1">
                    <Leaf className="w-3 h-3" />
                    Eco
                  </span>
                )}
                <span className="ml-auto px-2 py-0.5 bg-slate-50 text-slate-500 rounded-md text-xs font-medium capitalize">
                  {design.budgetTier}
                </span>
              </div>

              {/* Name & Description */}
              <h3 className="text-base font-extrabold text-slate-900 mb-1">{design.name}</h3>
              <p className="text-sm text-slate-500 line-clamp-2 mb-3">{design.description}</p>

              {/* Color Palette */}
              <div className="flex items-center gap-1.5 mb-3">
                <Palette className="w-3.5 h-3.5 text-slate-400" />
                {design.colorPalette.slice(0, 6).map((color, i) => (
                  <div
                    key={i}
                    className="w-5 h-5 rounded-full border border-slate-200"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <Ruler className="w-3.5 h-3.5 text-slate-400" />
                  <span>{design.area} sq ft</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                  <span>{formatBudget(design.estimatedBudget)}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                  <span>{design.rooms.length} rooms</span>
                </div>
              </div>

              {/* Materials Preview */}
              {design.materials.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {design.materials.slice(0, 3).map((mat) => (
                    <span
                      key={mat.id}
                      className="px-2 py-0.5 bg-slate-50 text-slate-600 rounded-md text-xs font-medium"
                    >
                      {mat.name}
                    </span>
                  ))}
                  {design.materials.length > 3 && (
                    <span className="px-2 py-0.5 text-slate-400 text-xs font-medium">
                      +{design.materials.length - 3} more
                    </span>
                  )}
                </div>
              )}

              {/* Select Button */}
              <div className="mt-auto">
                <button
                  onClick={() => handleSelect(design)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white text-sm font-medium hover:shadow-md transition-all"
                >
                  Select & Customize
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
