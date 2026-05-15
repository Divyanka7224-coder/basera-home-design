import { useState, useRef, useCallback } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { useNavigate } from 'react-router-dom';
import {
  RotateCw,
  Trash2,
  Box,
  ChevronLeft,
  Paintbrush,
  Armchair,
  DollarSign,
  Image,
  Plus,
  Move,
  MousePointer2,
  Eye,
} from 'lucide-react';
import type { FurnitureItem, ViewMode } from '../lib/types';
import { FURNITURE_CATALOG } from '../lib/types';
import { generateBudgetItems } from '../lib/designGenerator';

const INDIAN_REFERENCE_IMAGES: Record<string, string[]> = {
  modern: [
    'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/276655/pexels-photo-276655.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1128553/pexels-photo-1128553.jpeg?auto=compress&cs=tinysrgb&w=400',
  ],
  traditional: [
    'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/2088125/pexels-photo-2088125.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/3797661/pexels-photo-3797661.jpeg?auto=compress&cs=tinysrgb&w=400',
  ],
  minimalist: [
    'https://images.pexels.com/photos/276655/pexels-photo-276655.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1501185/pexels-photo-1501185.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1125136/pexels-photo-1125136.jpeg?auto=compress&cs=tinysrgb&w=400',
  ],
  luxury: [
    'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/3807688/pexels-photo-3807688.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4005638/pexels-photo-4005638.jpeg?auto=compress&cs=tinysrgb&w=400',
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

const ROOM_COLORS = [
  '#E8D5B7', '#D4A574', '#C9B8A1', '#B8C5D6', '#A8D5BA',
  '#F5E6CC', '#E0C8A8', '#D6C4B0', '#C4D7E0', '#B5D6C8',
  '#FAFAFA', '#F0F0F0', '#E0E0E0', '#D5D5D5', '#C0C0C0',
  '#EF5350', '#FF7043', '#FFA726', '#66BB6A', '#42A5F5',
];

type SidePanel = 'rooms' | 'furniture' | 'colors' | 'budget' | 'references' | null;

export default function Editor() {
  const navigate = useNavigate();
  const { currentDesign, setCurrentDesign, viewMode, setViewMode } = useDesign();
  const svgRef = useRef<SVGSVGElement>(null);

  const [sidePanel, setSidePanel] = useState<SidePanel>('rooms');
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [selectedFurnitureId, setSelectedFurnitureId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [dragItem, setDragItem] = useState<{ id: string; roomId: string; offsetX: number; offsetY: number } | null>(null);

  const design = currentDesign;
  const selectedRoom = design?.rooms.find((r) => r.id === selectedRoomId) || null;
  const selectedFurniture = selectedRoom?.furniture.find((f) => f.id === selectedFurnitureId) || null;

  const getSVGCoords = useCallback(
    (clientX: number, clientY: number): { x: number; y: number } => {
      if (!svgRef.current) return { x: 0, y: 0 };
      const pt = svgRef.current.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      const ctm = svgRef.current.getScreenCTM();
      if (!ctm) return { x: 0, y: 0 };
      const svgPt = pt.matrixTransform(ctm.inverse());
      return { x: svgPt.x, y: svgPt.y };
    },
    []
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, roomId: string, furnitureId: string) => {
      e.stopPropagation();
      const coords = getSVGCoords(e.clientX, e.clientY);
      const room = design?.rooms.find((r) => r.id === roomId);
      const item = room?.furniture.find((f) => f.id === furnitureId);
      if (!item) return;
      setSelectedFurnitureId(furnitureId);
      setSelectedRoomId(roomId);
      setIsDragging(true);
      setDragItem({ id: furnitureId, roomId, offsetX: coords.x - item.x, offsetY: coords.y - item.y });
    },
    [design, getSVGCoords]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!dragItem || !design) return;
      const coords = getSVGCoords(e.clientX, e.clientY);
      const newX = Math.max(0, coords.x - dragItem.offsetX);
      const newY = Math.max(0, coords.y - dragItem.offsetY);
      const updatedDesign = {
        ...design,
        rooms: design.rooms.map((room) => {
          if (room.id !== dragItem.roomId) return room;
          return {
            ...room,
            furniture: room.furniture.map((f) =>
              f.id === dragItem.id ? { ...f, x: Math.round(newX), y: Math.round(newY) } : f
            ),
          };
        }),
      };
      setCurrentDesign(updatedDesign);
    },
    [dragItem, design, setCurrentDesign, getSVGCoords]
  );

  const handleMouseUp = useCallback(() => { setDragItem(null); setIsDragging(false); }, []);

  const handleRoomClick = useCallback((roomId: string) => {
    setSelectedRoomId(roomId);
    setSelectedFurnitureId(null);
    setSidePanel('furniture');
  }, []);

  const handleCanvasClick = useCallback(() => {
    setSelectedRoomId(null);
    setSelectedFurnitureId(null);
  }, []);

  const addFurnitureToRoom = useCallback(
    (catalogItem: { type: string; name: string; defaultWidth: number; defaultHeight: number; color: string }) => {
      if (!design || !selectedRoomId) return;
      const newItem: FurnitureItem = {
        id: Math.random().toString(36).substring(2, 11),
        type: catalogItem.type,
        name: catalogItem.name,
        x: 10 + Math.random() * 30,
        y: 10 + Math.random() * 20,
        width: catalogItem.defaultWidth,
        height: catalogItem.defaultHeight,
        rotation: 0,
        color: catalogItem.color,
      };
      const updatedDesign = {
        ...design,
        rooms: design.rooms.map((room) =>
          room.id === selectedRoomId ? { ...room, furniture: [...room.furniture, newItem] } : room
        ),
      };
      setCurrentDesign(updatedDesign);
      setSelectedFurnitureId(newItem.id);
    },
    [design, selectedRoomId, setCurrentDesign]
  );

  const rotateFurniture = useCallback(() => {
    if (!design || !selectedFurnitureId || !selectedRoomId) return;
    const updatedDesign = {
      ...design,
      rooms: design.rooms.map((room) => {
        if (room.id !== selectedRoomId) return room;
        return {
          ...room,
          furniture: room.furniture.map((f) =>
            f.id === selectedFurnitureId ? { ...f, rotation: (f.rotation + 90) % 360 } : f
          ),
        };
      }),
    };
    setCurrentDesign(updatedDesign);
  }, [design, selectedFurnitureId, selectedRoomId, setCurrentDesign]);

  const deleteFurniture = useCallback(() => {
    if (!design || !selectedFurnitureId || !selectedRoomId) return;
    const updatedDesign = {
      ...design,
      rooms: design.rooms.map((room) => {
        if (room.id !== selectedRoomId) return room;
        return { ...room, furniture: room.furniture.filter((f) => f.id !== selectedFurnitureId) };
      }),
    };
    setCurrentDesign(updatedDesign);
    setSelectedFurnitureId(null);
  }, [design, selectedFurnitureId, selectedRoomId, setCurrentDesign]);

  const changeRoomColor = useCallback(
    (color: string) => {
      if (!design || !selectedRoomId) return;
      const updatedDesign = {
        ...design,
        rooms: design.rooms.map((room) =>
          room.id === selectedRoomId ? { ...room, color } : room
        ),
      };
      setCurrentDesign(updatedDesign);
    },
    [design, selectedRoomId, setCurrentDesign]
  );

  if (!design) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-50 px-4">
        <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mb-4">
          <Box className="w-8 h-8 text-teal-500" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-900 mb-2">No Design Selected</h2>
        <p className="text-slate-500 text-center mb-6 max-w-md">
          Create a new design or select an existing one to start editing your floor plan.
        </p>
        <button
          onClick={() => navigate('/new')}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 text-white font-medium hover:bg-teal-700 transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
          Create New Design
        </button>
      </div>
    );
  }

  const referencePhotos = INDIAN_REFERENCE_IMAGES[design.style] || INDIAN_REFERENCE_IMAGES.modern;
  const budgetItems = generateBudgetItems(design);
  const totalBudget = budgetItems.reduce((sum, item) => sum + item.totalPrice, 0);
  const categoryTotals = budgetItems.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.totalPrice;
    return acc;
  }, {});

  const allRooms = design.rooms;
  const maxX = Math.max(...allRooms.map((r) => r.x + r.width), 30);
  const maxY = Math.max(...allRooms.map((r) => r.y + r.height), 20);
  const padding = 4;
  const viewBoxW = maxX + padding * 2;
  const viewBoxH = maxY + padding * 2;

  const formatBudget = (amount: number) => {
    if (amount >= 10000000) return `${(amount / 10000000).toFixed(1)} Cr`;
    if (amount >= 100000) return `${(amount / 100000).toFixed(1)} L`;
    return amount.toLocaleString('en-IN');
  };

  const selectedRoomType = selectedRoom?.type || 'living';
  const catalogKey = Object.keys(FURNITURE_CATALOG).find((k) => k === selectedRoomType) || 'living';
  const catalogItems = FURNITURE_CATALOG[catalogKey] || [];

  const panelTabs: { key: SidePanel; label: string; icon: React.ReactNode }[] = [
    { key: 'rooms', label: 'Rooms', icon: <Eye className="w-4 h-4" /> },
    { key: 'furniture', label: 'Furniture', icon: <Armchair className="w-4 h-4" /> },
    { key: 'colors', label: 'Colors', icon: <Paintbrush className="w-4 h-4" /> },
    { key: 'budget', label: 'Budget', icon: <DollarSign className="w-4 h-4" /> },
    { key: 'references', label: 'Photos', icon: <Image className="w-4 h-4" /> },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Left Side Panel */}
      <div className="w-72 bg-white border-r border-slate-200 flex flex-col shrink-0 z-10">
        {/* Back + Design Name */}
        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>
          <h1 className="text-sm font-extrabold text-slate-900 truncate">{design.name}</h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-2 py-0.5 bg-teal-50 text-teal-700 rounded-md text-xs font-medium capitalize">{design.style}</span>
            <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded-md text-xs font-medium capitalize">{design.budgetTier}</span>
          </div>
        </div>

        {/* Panel Tabs */}
        <div className="flex border-b border-slate-100">
          {panelTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setSidePanel(tab.key)}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 text-xs font-medium transition-colors ${
                sidePanel === tab.key
                  ? 'text-teal-700 border-b-2 border-teal-600 bg-teal-50/50'
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Panel Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Rooms Panel */}
          {sidePanel === 'rooms' && (
            <div className="p-4">
              <p className="text-xs text-slate-500 mb-3">Click a room on the plan to select it, then add furniture or change colors.</p>
              <div className="space-y-2">
                {design.rooms.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => { setSelectedRoomId(room.id); setSelectedFurnitureId(null); setSidePanel('furniture'); }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                      selectedRoomId === room.id
                        ? 'border-teal-300 bg-teal-50'
                        : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg border border-slate-200 shrink-0" style={{ backgroundColor: room.color }} />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-800">{room.name}</div>
                      <div className="text-xs text-slate-400">{room.width} x {room.height} | {room.furniture.length} items</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Furniture Panel */}
          {sidePanel === 'furniture' && (
            <div className="p-4">
              {selectedRoom ? (
                <>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-md border border-slate-200" style={{ backgroundColor: selectedRoom.color }} />
                    <h3 className="text-sm font-extrabold text-slate-900">{selectedRoom.name}</h3>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">Click an item below to add it to this room.</p>

                  {/* Room type tabs */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {Object.keys(FURNITURE_CATALOG).map((key) => (
                      <button
                        key={key}
                        onClick={() => {
                          const room = design.rooms.find(r => r.id === selectedRoomId);
                          if (room) {
                            // Just switch catalog view
                          }
                        }}
                        className={`px-2 py-1 rounded-md text-xs font-medium transition-colors ${
                          catalogKey === key
                            ? 'bg-teal-50 text-teal-700'
                            : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                        }`}
                      >
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                      </button>
                    ))}
                  </div>

                  {/* Add furniture buttons */}
                  <div className="space-y-2">
                    {catalogItems.map((item) => (
                      <button
                        key={item.type}
                        onClick={() => addFurnitureToRoom(item)}
                        className="w-full flex items-center gap-3 p-2.5 rounded-xl border border-slate-100 hover:border-teal-200 hover:bg-teal-50/50 transition-all text-left group"
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ backgroundColor: item.color + '20' }}
                        >
                          <div
                            className="rounded"
                            style={{
                              width: Math.min(18, item.defaultWidth * 0.25),
                              height: Math.min(14, item.defaultHeight * 0.3),
                              backgroundColor: item.color,
                            }}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-medium text-slate-800">{item.name}</div>
                          <div className="text-xs text-slate-400">{item.defaultWidth} x {item.defaultHeight}</div>
                        </div>
                        <Plus className="w-4 h-4 text-slate-300 group-hover:text-teal-500 transition-colors" />
                      </button>
                    ))}
                  </div>

                  {/* Selected furniture actions */}
                  {selectedFurniture && (
                    <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded-md border border-slate-200" style={{ backgroundColor: selectedFurniture.color }} />
                        <span className="text-sm font-semibold text-slate-800">{selectedFurniture.name}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={rotateFurniture}
                          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          Rotate
                        </button>
                        <button
                          onClick={deleteFurniture}
                          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="py-8 text-center">
                  <MousePointer2 className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs text-slate-400">Click a room on the floor plan first, then add furniture here.</p>
                </div>
              )}
            </div>
          )}

          {/* Colors Panel */}
          {sidePanel === 'colors' && (
            <div className="p-4">
              {selectedRoom ? (
                <>
                  <h3 className="text-sm font-extrabold text-slate-900 mb-1">Paint {selectedRoom.name}</h3>
                  <p className="text-xs text-slate-500 mb-3">Pick a color for this room's walls.</p>
                  <div className="grid grid-cols-5 gap-2 mb-4">
                    {ROOM_COLORS.map((color) => (
                      <button
                        key={color}
                        onClick={() => changeRoomColor(color)}
                        className={`w-10 h-10 rounded-lg border-2 transition-transform hover:scale-110 ${
                          selectedRoom.color === color ? 'border-teal-500 ring-2 ring-teal-200' : 'border-slate-200'
                        }`}
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs font-medium text-slate-600 mb-1">Current Color</div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md border border-slate-200" style={{ backgroundColor: selectedRoom.color }} />
                      <span className="text-sm font-mono text-slate-700">{selectedRoom.color}</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="text-xs font-medium text-slate-600 mb-2">Design Palette</div>
                    <div className="flex items-center gap-1.5">
                      {design.colorPalette.slice(0, 6).map((color, i) => (
                        <button
                          key={i}
                          onClick={() => changeRoomColor(color)}
                          className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                            selectedRoom.color === color ? 'border-teal-500 ring-2 ring-teal-200' : 'border-slate-200'
                          }`}
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="py-8 text-center">
                  <Paintbrush className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs text-slate-400">Click a room on the floor plan to change its color.</p>
                </div>
              )}
            </div>
          )}

          {/* Budget Panel */}
          {sidePanel === 'budget' && (
            <div className="p-4">
              <h3 className="text-sm font-extrabold text-slate-900 mb-1">Budget Breakdown</h3>
              <p className="text-xs text-slate-500 mb-3">Estimated costs for your design</p>
              <div className="p-4 rounded-xl bg-gradient-to-br from-teal-50 to-blue-50 border border-teal-100 mb-4">
                <div className="text-xs font-medium text-teal-700 mb-1">Total Estimated Budget</div>
                <div className="text-2xl font-bold text-teal-900">
                  {formatBudget(totalBudget + design.estimatedBudget)}
                </div>
              </div>
              <div className="space-y-3">
                {Object.entries(categoryTotals).map(([category, amount]) => {
                  const pct = totalBudget > 0 ? (amount / totalBudget) * 100 : 0;
                  return (
                    <div key={category}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="font-medium text-slate-700">{category}</span>
                        <span className="text-slate-500">{formatBudget(amount)}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-teal-400 to-blue-500 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* References Panel */}
          {sidePanel === 'references' && (
            <div className="p-4">
              <h3 className="text-sm font-extrabold text-slate-900 mb-1">Reference Photos</h3>
              <p className="text-xs text-slate-500 mb-3">
                <span className="px-1.5 py-0.5 bg-teal-50 text-teal-700 rounded text-xs font-medium capitalize">{design.style}</span>
                {' '}style inspiration
              </p>
              <div className="space-y-3">
                {referencePhotos.map((url, i) => (
                  <div key={i} className="relative rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
                    <img
                      src={url}
                      alt={`${design.style} reference ${i + 1}`}
                      className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Design Info Footer */}
        <div className="border-t border-slate-100 p-4 bg-slate-50">
          <div className="space-y-1.5 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Total Area</span>
              <span className="font-semibold text-slate-800">{design.area} sq ft</span>
            </div>
            <div className="flex justify-between">
              <span>Rooms</span>
              <span className="font-semibold text-slate-800">{design.rooms.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Budget</span>
              <span className="font-semibold text-slate-800">{formatBudget(design.estimatedBudget)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Toolbar */}
        <div className="h-12 bg-white border-b border-slate-200 flex items-center px-4 gap-2 shrink-0 z-10">
          {/* Drag status indicator */}
          {isDragging && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-xs font-medium text-teal-700">
              <Move className="w-3.5 h-3.5" />
              Dragging...
            </div>
          )}
          {!isDragging && selectedFurniture && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600">
              <MousePointer2 className="w-3.5 h-3.5" />
              {selectedFurniture.name} selected - drag to move
            </div>
          )}

          <div className="w-px h-6 bg-slate-200 mx-1" />

          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('2d')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                viewMode === '2d' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              2D Plan
            </button>
            <button
              onClick={() => setViewMode('3d')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                viewMode === '3d' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              3D View
            </button>
          </div>

          <div className="flex-1" />

          {/* Zoom Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
              className="w-7 h-7 flex items-center justify-center rounded-md bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors text-sm font-bold"
            >
              -
            </button>
            <span className="text-xs font-medium text-slate-600 w-10 text-center">{Math.round(zoom * 100)}%</span>
            <button
              onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
              className="w-7 h-7 flex items-center justify-center rounded-md bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors text-sm font-bold"
            >
              +
            </button>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 overflow-hidden relative bg-slate-100">
          {viewMode === '2d' ? (
            <div
              className="w-full h-full flex items-center justify-center"
              onMouseMove={dragItem ? handleMouseMove : undefined}
              onMouseUp={dragItem ? handleMouseUp : undefined}
              onMouseLeave={dragItem ? handleMouseUp : undefined}
            >
              <svg
                ref={svgRef}
                viewBox={`${-padding} ${-padding} ${viewBoxW} ${viewBoxH}`}
                className="bg-white rounded-lg shadow-sm"
                style={{ width: `${zoom * 80}%`, maxWidth: '90%', maxHeight: '90%' }}
                onClick={handleCanvasClick}
              >
                <defs>
                  <pattern id="grid" width="1" height="1" patternUnits="userSpaceOnUse">
                    <path d="M 1 0 L 0 0 0 1" fill="none" stroke="#f1f5f9" strokeWidth="0.05" />
                  </pattern>
                </defs>
                <rect x={-padding} y={-padding} width={viewBoxW} height={viewBoxH} fill="url(#grid)" />

                {design.rooms.map((room) => {
                  const isSelected = room.id === selectedRoomId;
                  return (
                    <g
                      key={room.id}
                      onClick={(e) => { e.stopPropagation(); handleRoomClick(room.id); }}
                      className="cursor-pointer"
                    >
                      <rect
                        x={room.x}
                        y={room.y}
                        width={room.width}
                        height={room.height}
                        fill={room.color}
                        fillOpacity={isSelected ? 0.35 : 0.2}
                        stroke={isSelected ? '#0d9488' : room.color}
                        strokeWidth={isSelected ? 0.3 : 0.15}
                        rx={0.2}
                      />
                      <text
                        x={room.x + room.width / 2}
                        y={room.y + 0.8}
                        textAnchor="middle"
                        fontSize={0.7}
                        fill="#1e293b"
                        fontWeight={600}
                      >
                        {room.name}
                      </text>
                      <text
                        x={room.x + room.width / 2}
                        y={room.y + 1.5}
                        textAnchor="middle"
                        fontSize={0.45}
                        fill="#64748b"
                      >
                        {room.width} x {room.height}
                      </text>

                      {room.furniture.map((item) => {
                        const isFurnitureSelected = item.id === selectedFurnitureId;
                        const isBeingDragged = dragItem?.id === item.id;
                        const scaleW = item.width / 100;
                        const scaleH = item.height / 100;
                        const fw = Math.min(scaleW * room.width * 0.8, room.width * 0.8);
                        const fh = Math.min(scaleH * room.height * 0.8, room.height * 0.8);
                        const fx = room.x + (item.x / 100) * room.width;
                        const fy = room.y + (item.y / 100) * room.height;

                        return (
                          <g
                            key={item.id}
                            onMouseDown={(e) => handleMouseDown(e, room.id, item.id)}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedFurnitureId(item.id);
                              setSelectedRoomId(room.id);
                            }}
                            style={{ cursor: isBeingDragged ? 'grabbing' : 'grab' }}
                          >
                            <rect
                              x={fx}
                              y={fy}
                              width={fw}
                              height={fh}
                              fill={item.color}
                              fillOpacity={isBeingDragged ? 0.95 : 0.8}
                              stroke={isFurnitureSelected ? '#0d9488' : isBeingDragged ? '#0d9488' : 'rgba(0,0,0,0.1)'}
                              strokeWidth={isFurnitureSelected || isBeingDragged ? 0.2 : 0.05}
                              strokeDasharray={isBeingDragged ? '0.3 0.15' : 'none'}
                              rx={0.1}
                              transform={`rotate(${item.rotation}, ${fx + fw / 2}, ${fy + fh / 2})`}
                            />
                            <text
                              x={fx + fw / 2}
                              y={fy + fh / 2}
                              textAnchor="middle"
                              dominantBaseline="central"
                              fontSize={Math.min(fw, fh) * 0.35}
                              fill="#fff"
                              fontWeight={500}
                              transform={`rotate(${item.rotation}, ${fx + fw / 2}, ${fy + fh / 2})`}
                              style={{ pointerEvents: 'none' }}
                            >
                              {item.name.split(' ')[0]}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  );
                })}

                <rect
                  x={-padding}
                  y={-padding}
                  width={viewBoxW}
                  height={viewBoxH}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth={0.1}
                  rx={0.3}
                />
              </svg>
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8">
              <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 max-w-md w-full text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Box className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-2">3D View</h3>
                <p className="text-sm text-slate-500 mb-4">
                  Interactive 3D walkthrough rendering is coming soon. You can continue editing in 2D plan view.
                </p>
                <button
                  onClick={() => setViewMode('2d')}
                  className="px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 transition-all"
                >
                  Switch to 2D Plan
                </button>
              </div>
            </div>
          )}

          {/* Quick tip overlay when nothing selected */}
          {viewMode === '2d' && !selectedRoomId && !dragItem && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900/80 text-white text-xs px-4 py-2 rounded-full backdrop-blur-sm">
              Click a room to select it -- then add furniture or drag items to reposition
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
