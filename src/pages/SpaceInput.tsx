import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useDesign } from '../contexts/DesignContext';
import { supabase } from '../lib/supabase';
import { generateDesigns } from '../lib/designGenerator';
import { Hop as Home, Building2, Briefcase, GraduationCap, ShoppingBag, UtensilsCrossed, Heart, Warehouse, Leaf, Mic, ArrowRight, Sparkles, Ruler, MapPin, Layers, Wrench, Paintbrush, Hammer } from 'lucide-react';
import type { SpaceInput as SpaceInputType } from '../lib/types';
import { SPACE_TYPE_OPTIONS, STYLE_OPTIONS } from '../lib/types';

const ICON_MAP: Record<string, React.FC<any>> = {
  Home,
  Building2,
  Briefcase,
  GraduationCap,
  ShoppingBag,
  UtensilsCrossed,
  Heart,
  Warehouse,
};

const RENOVATION_TYPES = [
  { value: 'new-construction', label: 'New Construction', icon: Home, costFactors: 'Land acquisition, foundation work, structural framework, and complete build from scratch. Starting from \u20b91,800/sq ft.' },
  { value: 'full-renovation', label: 'Full Renovation', icon: Wrench, costFactors: 'Complete teardown of interiors, re-plumbing, re-wiring, new flooring, and fresh finishes. Starting from \u20b91,200/sq ft.' },
  { value: 'partial-renovation', label: 'Partial Renovation', icon: Paintbrush, costFactors: 'Selective upgrades: painting, modular kitchen, bathroom retrofit, or flooring replacement. Starting from \u20b9600/sq ft.' },
  { value: 'commercial-reno', label: 'Commercial Reno', icon: Hammer, costFactors: 'Office fit-out, retail layout, fire safety compliance, and HVAC modifications. Starting from \u20b92,000/sq ft.' },
] as const;

const STYLE_PHOTOS: Record<string, string> = {
  modern: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=300',
  traditional: 'https://images.pexels.com/photos/2088125/pexels-photo-2088125.jpeg?auto=compress&cs=tinysrgb&w=300',
  minimalist: 'https://images.pexels.com/photos/1501185/pexels-photo-1501185.jpeg?auto=compress&cs=tinysrgb&w=300',
  luxury: 'https://images.pexels.com/photos/3807688/pexels-photo-3807688.jpeg?auto=compress&cs=tinysrgb&w=300',
  industrial: 'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=300',
  scandinavian: 'https://images.pexels.com/photos/6287584/pexels-photo-6287584.jpeg?auto=compress&cs=tinysrgb&w=300',
};

const BUDGET_TIERS = [
  { value: 'low' as const, label: 'Low', range: '\u20b91,800 - \u20b92,500/sq ft', color: 'bg-emerald-100 text-emerald-700 border-emerald-300' },
  { value: 'medium' as const, label: 'Medium', range: '\u20b93,500 - \u20b95,000/sq ft', color: 'bg-amber-100 text-amber-700 border-amber-300' },
  { value: 'premium' as const, label: 'Premium', range: '\u20b97,000 - \u20b912,000/sq ft', color: 'bg-purple-100 text-purple-700 border-purple-300' },
];

export default function SpaceInputPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { setSpaceInput, setGeneratedDesigns } = useDesign();

  const [name, setName] = useState('');
  const [spaceType, setSpaceType] = useState<SpaceInputType['spaceType']>('home');
  const [purpose, setPurpose] = useState('');
  const [area, setArea] = useState<number>(0);
  const [length, setLength] = useState<number>(0);
  const [width, setWidth] = useState<number>(0);
  const [floors, setFloors] = useState<number>(1);
  const [rooms, setRooms] = useState<number>(1);
  const [location, setLocation] = useState('');
  const [style, setStyle] = useState<SpaceInputType['style']>('modern');
  const [budgetTier, setBudgetTier] = useState<SpaceInputType['budgetTier']>('medium');
  const [sustainabilityMode, setSustainabilityMode] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Voice input
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [voiceFields, setVoiceFields] = useState<string[]>([]);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-IN';

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setVoiceTranscript(transcript);
        const fields = parseVoiceInput(transcript);
        setVoiceFields(fields);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  function parseVoiceInput(transcript: string): string[] {
    const lower = transcript.toLowerCase();
    const filled: string[] = [];

    // Area - match patterns like "2000 sq ft", "2000 square feet", "2000 sqft", "area 2000"
    const areaMatch = lower.match(/(\d+)\s*(?:sq\s*ft|square\s*feet|sqft|square\s*foot|square feet)/);
    if (areaMatch) { setArea(parseInt(areaMatch[1], 10)); filled.push('Area'); }
    else {
      const areaWord = lower.match(/area\s+(?:is\s+)?(\d+)/);
      if (areaWord) { setArea(parseInt(areaWord[1], 10)); filled.push('Area'); }
    }

    // Length
    const lenMatch = lower.match(/(\d+)\s*(?:ft|feet|foot)\s*(?:long|length)/);
    if (lenMatch) { setLength(parseInt(lenMatch[1], 10)); filled.push('Length'); }
    else {
      const lenWord = lower.match(/length\s+(?:is\s+)?(\d+)/);
      if (lenWord) { setLength(parseInt(lenWord[1], 10)); filled.push('Length'); }
    }

    // Width
    const widMatch = lower.match(/(\d+)\s*(?:ft|feet|foot)\s*(?:wide|width)/);
    if (widMatch) { setWidth(parseInt(widMatch[1], 10)); filled.push('Width'); }
    else {
      const widWord = lower.match(/width\s+(?:is\s+)?(\d+)/);
      if (widWord) { setWidth(parseInt(widWord[1], 10)); filled.push('Width'); }
    }

    // Floors
    const floorMatch = lower.match(/(\d+)\s*(?:floor|floors|storey|storeys|story|stories)/);
    if (floorMatch) { setFloors(parseInt(floorMatch[1], 10)); filled.push('Floors'); }

    // Rooms / BHK
    const roomMatch = lower.match(/(\d+)\s*(?:room|rooms|bhk)/);
    if (roomMatch) { setRooms(parseInt(roomMatch[1], 10)); filled.push('Rooms'); }

    // Space type
    const spaceTypeMap: Record<string, string> = {
      'home': 'home', 'house': 'home', 'residential': 'home', 'flat': 'home', 'apartment': 'apartment', 'flat apartment': 'apartment',
      'office': 'office', 'school': 'school', 'shop': 'shop', 'store': 'shop', 'restaurant': 'restaurant', 'cafe': 'restaurant',
      'clinic': 'clinic', 'hospital': 'clinic', 'warehouse': 'warehouse', 'godown': 'warehouse',
    };
    for (const [keyword, value] of Object.entries(spaceTypeMap)) {
      if (lower.includes(keyword)) { setSpaceType(value as any); filled.push('Space Type'); break; }
    }

    // Style
    const styleMap: Record<string, string> = {
      'modern': 'modern', 'contemporary': 'modern',
      'traditional': 'traditional', 'indian': 'traditional', 'classic': 'traditional',
      'minimalist': 'minimalist', 'minimal': 'minimalist', 'simple': 'minimalist',
      'luxury': 'luxury', 'luxurious': 'luxury', 'premium': 'luxury',
      'industrial': 'industrial', 'scandinavian': 'scandinavian', 'scandi': 'scandinavian',
    };
    for (const [keyword, value] of Object.entries(styleMap)) {
      if (lower.includes(keyword)) { setStyle(value as any); filled.push('Style'); break; }
    }

    // Budget tier
    const budgetMap: Record<string, string> = {
      'low budget': 'low', 'economy': 'low', 'affordable': 'low', 'cheap': 'low',
      'medium budget': 'medium', 'standard': 'medium', 'mid': 'medium',
      'high budget': 'premium', 'premium': 'premium', 'expensive': 'premium', 'luxury budget': 'premium',
    };
    for (const [keyword, value] of Object.entries(budgetMap)) {
      if (lower.includes(keyword)) { setBudgetTier(value as any); filled.push('Budget'); break; }
    }

    // Location - Indian cities
    const cities = ['mumbai', 'delhi', 'bangalore', 'bengaluru', 'hyderabad', 'chennai', 'kolkata', 'pune', 'ahmedabad', 'jaipur', 'lucknow', 'chandigarh', 'indore', 'surat', 'nagpur', 'kochi', 'coimbatore', 'bhopal', 'goa', 'noida', 'gurgaon', 'gurugram'];
    for (const city of cities) {
      if (lower.includes(city)) {
        setLocation(city.charAt(0).toUpperCase() + city.slice(1));
        filled.push('Location');
        break;
      }
    }
    if (!filled.includes('Location')) {
      const inMatch = lower.match(/in\s+([a-zA-Z\s]+?)(?:\.|,|$)/);
      if (inMatch && inMatch[1].trim().length > 2) {
        const loc = inMatch[1].trim();
        setLocation(loc.charAt(0).toUpperCase() + loc.slice(1));
        filled.push('Location');
      }
    }

    // Project name
    const nameMatch = lower.match(/(?:name|call|title)\s+(?:it\s+)?(?:is\s+)?["']?([a-zA-Z\s]+?)["']?\s*(?:\.|,|$)/);
    if (nameMatch && nameMatch[1].trim().length > 1) {
      setName(nameMatch[1].trim().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
      filled.push('Name');
    }

    return filled;
  }

  function toggleVoiceInput() {
    if (!recognitionRef.current) {
      alert('Voice input is not supported in your browser. Please use Chrome or Edge.');
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setVoiceTranscript('');
      setVoiceFields([]);
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error('Failed to start recognition:', err);
        setIsListening(false);
      }
    }
  }

  async function handleGenerate() {
    if (!name.trim()) {
      alert('Please enter a project name.');
      return;
    }
    if (area <= 0) {
      alert('Please enter a valid area.');
      return;
    }

    setIsGenerating(true);

    const spaceInput: SpaceInputType = {
      name,
      spaceType,
      area,
      length,
      width,
      location,
      floors,
      rooms,
      purpose,
      style,
      budgetTier,
      sustainabilityMode,
    };

    setSpaceInput(spaceInput);
    const designs = generateDesigns(spaceInput);
    setGeneratedDesigns(designs);

    // Save to Supabase
    try {
      if (user) {
        await supabase.from('designs').insert(
          designs.map((d) => ({
            user_id: user.id,
            name: d.name,
            description: d.description,
            space_type: d.spaceType,
            area: d.area,
            style: d.style,
            budget_tier: d.budgetTier,
            estimated_budget: d.estimatedBudget,
            rooms: d.rooms,
            color_palette: d.colorPalette,
            materials: d.materials,
            lighting_preset: d.lightingPreset,
            sustainability_mode: d.sustainabilityMode,
          }))
        );
      }
    } catch (err) {
      console.error('Error saving designs to Supabase:', err);
    }

    setIsGenerating(false);
    navigate('/results');
  }

  const selectedRenovation = RENOVATION_TYPES.find((r) => r.value === purpose);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-950">Design Your Space</h1>
          <p className="text-gray-500 mt-2">Fill in the details below and let AI generate design options for you</p>
        </div>

        {/* Voice Input Section */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Mic className="w-5 h-5 text-teal-600" />
              <h2 className="text-lg font-extrabold text-gray-900">Voice Input</h2>
            </div>
            <button
              onClick={toggleVoiceInput}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                isListening
                  ? 'bg-red-100 text-red-700 hover:bg-red-200'
                  : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  isListening ? 'bg-red-500 animate-pulse' : 'bg-teal-500'
                }`}
              />
              {isListening ? 'Listening... Click to Stop' : 'Start Voice Input'}
            </button>
          </div>

          {isListening && !voiceTranscript && (
            <div className="flex items-center gap-3 p-3 bg-teal-50 rounded-lg border border-teal-100 mb-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span className="text-sm text-teal-700">Listening... speak now</span>
            </div>
          )}

          {voiceTranscript && (
            <div className="mb-3">
              <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3 border border-gray-100">
                "{voiceTranscript}"
              </p>
              {voiceFields.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <span className="text-xs text-gray-500">Filled:</span>
                  {voiceFields.map((field) => (
                    <span key={field} className="px-2 py-0.5 bg-teal-50 text-teal-700 rounded-md text-xs font-medium border border-teal-100">
                      {field}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          <p className="text-xs text-gray-400 mt-2">
            Try saying: "I want a modern home, 2000 sq ft, 3 BHK, in Mumbai, medium budget"
          </p>
        </div>

        {/* Project Name */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Project Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. My Dream Home"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
          />
        </div>

        {/* Space Type */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-extrabold text-gray-900 mb-4">Space Type</h2>
          <div className="grid grid-cols-4 gap-3">
            {SPACE_TYPE_OPTIONS.map((opt) => {
              const Icon = ICON_MAP[opt.icon];
              const isSelected = spaceType === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => setSpaceType(opt.value)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'border-teal-500 bg-teal-50 text-teal-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {Icon && <Icon className="w-6 h-6" />}
                  <span className="text-sm font-medium">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Purpose / Renovation Type */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-extrabold text-gray-900 mb-4">Purpose / Renovation Type</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {RENOVATION_TYPES.map((reno) => {
              const Icon = reno.icon;
              const isSelected = purpose === reno.value;
              return (
                <button
                  key={reno.value}
                  onClick={() => setPurpose(reno.value)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'border-teal-500 bg-teal-50 text-teal-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-sm font-medium text-center">{reno.label}</span>
                </button>
              );
            })}
          </div>
          {selectedRenovation && (
            <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <p className="text-sm text-amber-800">
                <span className="font-semibold">Cost Factors:</span> {selectedRenovation.costFactors}
              </p>
            </div>
          )}
        </div>

        {/* Dimensions */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <Ruler className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-extrabold text-gray-900">Dimensions</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Area (sq ft)</label>
              <input
                type="number"
                min={0}
                value={area || ''}
                onChange={(e) => setArea(Number(e.target.value))}
                placeholder="e.g. 2000"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Length (ft)</label>
              <input
                type="number"
                min={0}
                value={length || ''}
                onChange={(e) => setLength(Number(e.target.value))}
                placeholder="e.g. 50"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Width (ft)</label>
              <input
                type="number"
                min={0}
                value={width || ''}
                onChange={(e) => setWidth(Number(e.target.value))}
                placeholder="e.g. 40"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Floors</label>
              <input
                type="number"
                min={1}
                value={floors}
                onChange={(e) => setFloors(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rooms</label>
              <input
                type="number"
                min={1}
                value={rooms}
                onChange={(e) => setRooms(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Mumbai"
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Design Style */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <Layers className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-extrabold text-gray-900">Design Style</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {STYLE_OPTIONS.map((opt) => {
              const isSelected = style === opt.value;
              const photoUrl = STYLE_PHOTOS[opt.value];
              return (
                <button
                  key={opt.value}
                  onClick={() => setStyle(opt.value)}
                  className={`rounded-xl border-2 overflow-hidden transition-all text-left ${
                    isSelected
                      ? 'border-teal-500 ring-2 ring-teal-200'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="relative h-36 w-full">
                    <img
                      src={photoUrl}
                      alt={opt.label}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <span
                      className={`absolute bottom-2 left-3 text-sm font-bold ${
                        isSelected ? 'text-teal-300' : 'text-white'
                      }`}
                    >
                      {opt.label}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 p-3 leading-relaxed">{opt.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Budget Tier */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-extrabold text-gray-900 mb-4">Budget Tier</h2>
          <div className="grid grid-cols-3 gap-4">
            {BUDGET_TIERS.map((tier) => {
              const isSelected = budgetTier === tier.value;
              return (
                <button
                  key={tier.value}
                  onClick={() => setBudgetTier(tier.value)}
                  className={`p-4 rounded-xl border-2 text-center transition-all ${
                    isSelected
                      ? 'border-teal-500 bg-teal-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <span
                    className={`block text-lg font-bold ${
                      isSelected ? 'text-teal-700' : 'text-gray-900'
                    }`}
                  >
                    {tier.label}
                  </span>
                  <span
                    className={`block text-sm mt-1 ${
                      isSelected ? 'text-teal-600' : 'text-gray-500'
                    }`}
                  >
                    {tier.range}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sustainability Mode */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Leaf className="w-6 h-6 text-green-600" />
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">Sustainability Mode</h2>
                <p className="text-sm text-gray-500">Use eco-friendly materials and practices (+15% budget)</p>
              </div>
            </div>
            <button
              onClick={() => setSustainabilityMode(!sustainabilityMode)}
              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                sustainabilityMode ? 'bg-teal-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  sustainabilityMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Generate Button */}
        <div className="pb-8">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white text-lg font-semibold rounded-2xl shadow-sm transition-all"
          >
            {isGenerating ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Generating Designs...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate AI Designs
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
