import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, Bot, User, Sparkles } from 'lucide-react';
import { ChatMessage } from '../lib/types';

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Namaste! I am your AI Design Assistant. I can help you with interior design ideas, renovation planning, budget estimates in INR, Vastu tips, material selection, and much more. How can I help you today?',
  timestamp: new Date(),
};

const SUGGESTED_QUESTIONS = [
  'What are the latest interior design trends in India?',
  'How to plan a budget-friendly renovation under 5 lakh?',
  'Vastu tips for my new home',
  'Best materials for Indian climate?',
  'Modular kitchen design ideas',
  'Living room colour suggestions',
];

function getAIResponse(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes('design') && (lower.includes('trend') || lower.includes('latest'))) {
    return `Here are some trending interior design styles in India right now:\n\n1. **Japandi** - A fusion of Japanese minimalism and Scandinavian coziness, perfect for compact Indian apartments.\n2. **Eclectic Indian** - Blending traditional Indian motifs (bandhani, block prints) with modern furniture.\n3. **Sustainable Design** - Reclaimed wood, bamboo, and cork are hugely popular. Many Indian brands like Nilkamal and Pepperfry now offer eco-friendly lines.\n4. **Wabi-Sabi** - Embracing imperfection with natural textures like lime plaster walls and handmade tiles.\n5. **Smart Homes** - IoT-enabled lighting, automated curtains, and voice-controlled appliances are becoming standard in metro cities.\n\nWould you like details on any specific style?`;
  }

  if (lower.includes('renovation') || lower.includes('remodel')) {
    return `Great question! Here's a quick renovation guide for Indian homes:\n\n- **Kitchen Renovation**: 1.5 - 5 lakh INR (modular setup with laminate or acrylic finishes)\n- **Bathroom Renovation**: 50,000 - 2 lakh INR (tiles, fixtures, sanitaryware)\n- **Full Home (2 BHK)**: 3 - 10 lakh INR depending on materials and labour\n- **Full Home (3 BHK)**: 5 - 15 lakh INR\n\n**Tips:**\n- Always get at least 3 contractor quotes\n- Use BIS-certified cement and ISI-marked materials\n- Plan for 10-15% contingency budget\n- Check RERA compliance if renovating in a society\n\nWhich area are you planning to renovate? I can give more specific estimates.`;
  }

  if (lower.includes('budget') || lower.includes('cost') || lower.includes('price') || lower.includes('lakh') || lower.includes('expensive') || lower.includes('affordable')) {
    return `Here's a rough budget breakdown for Indian interiors:\n\n**Budget Tier (per sq.ft.):**\n- **Economy**: 800 - 1,200 INR/sq.ft. (laminate, local brands)\n- **Standard**: 1,200 - 2,000 INR/sq.ft. (veneer, branded fittings)\n- **Premium**: 2,000 - 4,000+ INR/sq.ft. (hardwood, Italian marble, luxury brands)\n\n**Typical Project Costs:**\n- 1 BHK (500 sq.ft.): 4 - 8 lakh INR\n- 2 BHK (800 sq.ft.): 6 - 15 lakh INR\n- 3 BHK (1200 sq.ft.): 10 - 25 lakh INR\n- Villa (2500 sq.ft.): 25 - 60 lakh INR\n\n**Money-Saving Tips:**\n- Choose Indian marble (Makrana, Ambaji) over Italian\n- Opt for WPC or MDF over solid wood for wardrobes\n- Buy during Diwali/Republic Day sales from brands like Pepperfry, Urban Ladder\n- Use local carpenters for custom work instead of ready-made\n\nWant a detailed budget for your specific space?`;
  }

  if (lower.includes('vastu') || lower.includes('vaastu') || lower.includes('shastra')) {
    return `Vastu Shastra is an important consideration in Indian home design! Here are key Vastu guidelines:\n\n**Room Placement:**\n- **Pooja Room**: North-East corner (Ishan Kon) is ideal\n- **Master Bedroom**: South-West corner\n- **Kitchen**: South-East corner (Agni Kon)\n- **Living Room**: North or East direction\n- **Study Room**: North-East or East\n\n**Key Tips:**\n- Main entrance should face North or East\n- Sleep with head towards South or East, never North\n- Avoid mirrors facing the bed\n- Keep the centre of the house (Brahmasthan) empty and clutter-free\n- Toilet should not be in North-East or South-West\n- Water storage should be in North-East\n\n**Modern Vastu-Friendly Practices:**\n- Use Vastu pyramids or crystals for corrections without major structural changes\n- Salt water cure in corners can neutralize negative energy\n- Growing Tulsi in the North-East brings positivity\n\nWant Vastu advice for a specific room?`;
  }

  if (lower.includes('material') || lower.includes('wood') || lower.includes('marble') || lower.includes('tile') || lower.includes('granite')) {
    return `Here's a guide to popular interior materials in India:\n\n**Flooring:**\n- **Vitrified Tiles**: 40 - 150 INR/sq.ft. (most popular, durable)\n- **Indian Marble**: 80 - 300 INR/sq.ft. (Makrana White, Ambaji)\n- **Italian Marble**: 250 - 1,000+ INR/sq.ft. (Statuario, Carrara)\n- **Granite**: 60 - 200 INR/sq.ft. (excellent for kitchen counters)\n- **Hardwood**: 200 - 500 INR/sq.ft. (Teak, Rosewood)\n\n**Woodwork:**\n- **Teak (Sagwan)**: 2,500 - 4,000 INR/cubic ft. (premium, termite-resistant)\n- **Plywood (BWR/BWP)**: 60 - 150 INR/sq.ft. (standard for wardrobes)\n- **MDF**: 40 - 80 INR/sq.ft. (budget-friendly, paintable)\n- **WPC**: 70 - 100 INR/sq.ft. (waterproof, great for kitchens)\n\n**Wall Finishes:**\n- **Asian Paints Royale**: 60 - 80 INR/sq.ft. (luxury emulsion)\n- **Textured Paint**: 80 - 150 INR/sq.ft.\n- **Wallpaper**: 50 - 200 INR/sq.ft. (rolled, imported)\n- **Lime Plaster**: 100 - 200 INR/sq.ft. (eco-friendly, breathable)\n\nWhich material category would you like more details on?`;
  }

  if (lower.includes('kitchen')) {
    return `Modular kitchen design guide for Indian homes:\n\n**Layouts:**\n- **L-Shaped**: Best for small to medium kitchens (common in 2 BHK)\n- **U-Shaped**: Ideal for larger kitchens, maximum storage\n- **Straight/Galley**: For compact spaces and studio apartments\n- **Island**: For spacious homes and villas\n\n**Material Options:**\n- **Shutter Finish**: Laminate (8,000 - 15,000 INR/ft), Acrylic (12,000 - 20,000 INR/ft), PU (15,000 - 25,000 INR/ft)\n- **Counter Top**: Granite (200 - 500 INR/sq.ft.), Quartz (400 - 1,000 INR/sq.ft.)\n- **Hardware**: Hettich or Hafele are recommended (soft-close hinges are a must!)\n\n**Indian Kitchen Essentials:**\n- Separate wet and dry area\n- Chimney with suction power 1200+ m3/hr for Indian cooking\n- Tall unit for grain storage (atta/dal bins)\n- Spice pull-out unit (masala rack)\n- Built-in hob with 4-5 burners\n- Stainless steel sink with drainboard\n\n**Budget Estimate:**\n- Basic modular kitchen: 1 - 2.5 lakh INR\n- Mid-range: 2.5 - 5 lakh INR\n- Premium: 5 - 10 lakh INR\n\nWant advice on a specific kitchen layout?`;
  }

  if (lower.includes('colour') || lower.includes('color') || lower.includes('paint')) {
    return `Colour suggestions for Indian homes:\n\n**Living Room:**\n- **Warm Neutrals**: Ivory Cream, Linen White, Soft Beige (pairs well with wooden furniture)\n- **Accent Walls**: Deep Teal, Terracotta, Olive Green (very trendy)\n- **Try**: Asian Paints Shade 9612 (Tranquil Dawn) or Berger E87-045\n\n**Bedroom:**\n- **Calming**: Lavender, Dusty Rose, Sage Green\n- **Bold**: Navy Blue, Charcoal, Forest Green\n- **Popular combos**: Beige + Teal, Grey + Mustard, White + Indigo\n\n**Kitchen:**\n- **Light & Bright**: White, Light Yellow, Soft Grey\n- **Avoid**: Dark colours in small kitchens (makes them feel cramped)\n\n**Vastu-Approved Colours:**\n- North rooms: Greens, blues\n- East rooms: White, light yellow\n- South rooms: Red, orange, yellow\n- West rooms: Blue, white\n\n**2025 Colour Trends in India:**\n- Earthy Terracotta & Clay\n- Sage & Olive Greens\n- Deep Indigo (Indian heritage-inspired)\n- Warm Sand & Desert Tones\n\nNeed help picking a colour scheme for a specific room?`;
  }

  if (lower.includes('style') || lower.includes('modern') || lower.includes('traditional') || lower.includes('minimalist') || lower.includes('luxury')) {
    return `Let me break down popular design styles for Indian homes:\n\n**Modern Contemporary**\n- Clean lines, neutral palette, open layout\n- Materials: Glass, steel, concrete, veneer\n- Budget: 1,200 - 2,500 INR/sq.ft.\n- Best for: Urban apartments, offices\n\n**Traditional Indian**\n- Carved wood, jaali panels, rich textiles\n- Materials: Teak, brass, silk, handloom\n- Budget: 1,500 - 3,000 INR/sq.ft.\n- Best for: Villas, heritage homes\n\n**Minimalist**\n- Less is more, hidden storage, neutral tones\n- Materials: MDF, laminate, matte finishes\n- Budget: 800 - 1,500 INR/sq.ft.\n- Best for: Small apartments, studios\n\n**Luxury**\n- Italian marble, branded fixtures, custom furniture\n- Materials: Italian marble, Baccarat, Flos lighting\n- Budget: 3,000+ INR/sq.ft.\n- Best for: Penthouses, large villas\n\n**Industrial**\n- Exposed brick, metal frames, concrete\n- Materials: MS steel, exposed brick, recycled wood\n- Budget: 1,000 - 2,000 INR/sq.ft.\n- Best for: Lofts, cafes, studios\n\nWhich style resonates with you? I can provide more detailed guidance.`;
  }

  if (lower.includes('living room') || lower.includes('bedroom') || lower.includes('bathroom')) {
    const room = lower.includes('living room')
      ? 'living room'
      : lower.includes('bedroom')
        ? 'bedroom'
        : 'bathroom';

    if (room === 'living room') {
      return `Living room design guide:\n\n**Layout Tips:**\n- Minimum 10x12 ft for a comfortable living room\n- Leave 3 ft walkway between furniture\n- TV viewing distance: 8-10 ft for 55\" TV\n\n**Furniture Essentials:**\n- Sofa set (3+1+1): 15,000 - 80,000 INR\n- Coffee table: 5,000 - 30,000 INR\n- TV unit: 8,000 - 40,000 INR\n- Bookshelf/cabinet: 5,000 - 25,000 INR\n\n**Indian Living Room Must-Haves:**\n- A dedicated shoe rack near the entrance\n- Wall-mounted or floor-standing puja unit (if applicable)\n- Curtains with sheer + blackout layers\n- A jhula or accent chair for Indian charm\n- Rugs: Hand-knotted Kashmiri or dhurrie for authenticity\n\n**Lighting:**\n- Ambient: 1 chandelier/pendant + 2 wall sconces\n- Task: Floor lamp for reading corner\n- Accent: LED strip under TV unit or cove ceiling\n\nWant help with a specific layout?`;
    }

    if (room === 'bedroom') {
      return `Bedroom design guide:\n\n**Master Bedroom:**\n- Minimum 10x12 ft\n- Bed with storage: 20,000 - 60,000 INR\n- Wardrobe (6-8 ft wide): 30,000 - 1,00,000 INR\n- Dressing unit: 8,000 - 30,000 INR\n\n**Kids' Bedroom:**\n- Bunk bed or loft bed: 15,000 - 40,000 INR\n- Study table: 5,000 - 15,000 INR\n- Bright colours, safety corners\n\n**Vastu Tips for Bedroom:**\n- Bed should face South or West wall\n- Mirror should not face the bed\n- Keep NE corner light and clean\n- Use warm, soothing colours\n\n**Storage Solutions:**\n- Loft storage above wardrobe (great for Indian homes)\n- Under-bed storage (hydraulic lift)\n- Bedside tables with drawers\n- Sliding wardrobe doors to save space\n\n**Budget Range:**\n- Basic: 50,000 - 1.5 lakh INR\n- Standard: 1.5 - 3 lakh INR\n- Premium: 3 - 6 lakh INR\n\nNeed more specific advice?`;
    }

    return `Bathroom design guide:\n\n**Standard Bathroom Sizes:**\n- Master: 5x7 ft minimum\n- Common: 4x6 ft minimum\n- Powder room: 3x5 ft\n\n**Materials & Costs:**\n- Wall tiles: 30 - 150 INR/sq.ft. (ceramic to vitrified)\n- Floor tiles: Anti-skid ceramic: 40 - 80 INR/sq.ft.\n- Sanitaryware (Jaguar/Kohler): 10,000 - 50,000 INR\n- Shower enclosure: 8,000 - 25,000 INR\n- Vanity: 5,000 - 30,000 INR\n\n**Indian Bathroom Must-Haves:**\n- Separate wet and dry area (very important!)\n- Wall-mounted commode for easy cleaning\n- Health faucet/spray (bidet sprayer)\n- Exhaust fan (minimum 100 CFM)\n- Anti-skid tiles (safety first)\n- Opaque window or ventilator\n\n**Budget Range:**\n- Basic: 30,000 - 80,000 INR\n- Standard: 80,000 - 2 lakh INR\n- Premium: 2 - 5 lakh INR\n\nWant specific product recommendations?`;
  }

  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey') || lower.includes('namaste')) {
    return `Namaste! Welcome to your AI Design Assistant. I am here to help you with:\n\n- Interior design ideas and trends\n- Budget planning in INR\n- Vastu Shastra guidelines\n- Material selection and pricing\n- Room-by-room design tips\n- Renovation planning\n- Style recommendations\n\nJust ask me anything about designing your space, and I will provide tailored advice for Indian homes. What would you like to explore?`;
  }

  if (lower.includes('lighting') || lower.includes('light')) {
    return `Lighting design guide for Indian homes:\n\n**Types of Lighting:**\n- **Ambient**: General illumination (ceiling lights, chandeliers)\n- **Task**: For specific activities (reading lamps, kitchen under-cabinet)\n- **Accent**: Highlight features (wall washers, spotlights)\n\n**Popular Options & Prices:**\n- LED Panel Lights: 500 - 2,000 INR each\n- Pendant Lights: 1,000 - 10,000 INR\n- Wall Sconces: 500 - 5,000 INR\n- Chandeliers: 3,000 - 50,000+ INR\n- LED Strip Lights: 100 - 300 INR/meter\n\n**Cove Lighting**: Very popular in Indian homes for false ceilings\n- Uses LED strips inside ceiling grooves\n- Creates soft, diffused light\n- Cost: 150 - 300 INR/ft (including profile)\n\n**Smart Lighting Options:**\n- Philips Hue: 2,000 - 5,000 INR/bulb\n- Wipro Garnet: 800 - 2,000 INR/bulb\n- Syska LED: 500 - 1,500 INR/bulb\n\n**Tips:**\n- Layer your lighting (never rely on a single source)\n- Use warm white (2700-3000K) for bedrooms\n- Cool white (4000K) for kitchens and work areas\n- Dimmers are a great investment!\n\nWant a lighting plan for a specific room?`;
  }

  if (lower.includes('furniture') || lower.includes('sofa') || lower.includes('wardrobe') || lower.includes('table')) {
    return `Furniture guide for Indian homes:\n\n**Popular Indian Brands:**\n- **Pepperfry**: Wide range, frequent sales (up to 50% off during Diwali)\n- **Urban Ladder**: Premium quality, good after-sales\n- **Nilkamal**: Budget-friendly, durable plastic & wood\n- **Godrej Interio**: Trusted, excellent warranty\n- **Wakefit**: Mattress & bed specialists, great value\n- **IKEA India**: Modern, flat-pack, affordable\n\n**Sofa Price Guide:**\n- Budget (fabric, local): 15,000 - 30,000 INR\n- Standard (branded, fabric): 30,000 - 70,000 INR\n- Premium (leather, custom): 70,000 - 2,00,000 INR\n\n**Bed Price Guide:**\n- Queen size (with storage): 15,000 - 50,000 INR\n- King size (with storage): 20,000 - 70,000 INR\n- Hydraulic storage adds 5,000 - 10,000 INR\n\n**Wardrobe Price Guide (per ft.):**\n- MDF/Laminate: 1,000 - 1,500 INR/ft.\n- Plywood/Veneer: 1,500 - 2,500 INR/ft.\n- Teak Wood: 3,000 - 5,000 INR/ft.\n\n**Pro Tip:** Always check the warranty and fabric grade (Martindale rub count for sofas). Need specific recommendations?`;
  }

  if (lower.includes('sustain') || lower.includes('eco') || lower.includes('green') || lower.includes('environment')) {
    return `Sustainable design guide for Indian homes:\n\n**Eco-Friendly Materials:**\n- **Bamboo**: 150 - 400 INR/sq.ft. (fast-growing, versatile)\n- **Cork**: 200 - 500 INR/sq.ft. (renewable, great insulation)\n- **Reclaimed Wood**: 100 - 300 INR/sq.ft. (character + sustainability)\n- **Lime Plaster**: 100 - 200 INR/sq.ft. (breathable, no VOCs)\n- **Recycled Tiles**: 40 - 120 INR/sq.ft.\n\n**Energy-Saving Features:**\n- Solar water heater: 15,000 - 30,000 INR (subsidies available via MNRE)\n- Solar panels: 40,000 - 70,000 INR/kW (govt. subsidy up to 40%)\n- LED lighting: Saves 75% electricity vs. incandescent\n- 5-star rated AC: Saves 20-30% on bills\n\n**Water Conservation:**\n- Rainwater harvesting: 15,000 - 50,000 INR (mandatory in many Indian cities)\n- Low-flow fixtures: 2,000 - 5,000 INR\n- Dual-flush toilets: 3,000 - 8,000 INR\n\n**Indian Green Building Certifications:**\n- IGBC (Indian Green Building Council)\n- GRIHA (Green Rating for Integrated Habitat Assessment)\n- Both provide incentives like property tax rebates in many cities\n\n**Low-Cost Eco Ideas:**\n- Indoor plants (money plant, areca palm, snake plant)\n- Jute and cotton dhurries instead of synthetic carpets\n- Upcycled furniture from Kabaad markets\n- Cow dung paving for garden paths\n\nWant to make your project more sustainable?`;
  }

  return `Thank you for your question! Here are some ways I can help with your design project:\n\n- **Design Trends**: Latest interior styles popular in India\n- **Budget Planning**: Cost estimates in INR for your project\n- **Vastu Guidance**: Traditional Vastu tips for your home\n- **Material Selection**: Indian materials with pricing\n- **Room Design**: Kitchen, bedroom, living room, bathroom\n- **Renovation**: Step-by-step renovation planning\n- **Lighting**: Layered lighting design tips\n- **Furniture**: Brands, pricing, and recommendations\n- **Sustainability**: Eco-friendly options for Indian homes\n\nTry asking me something specific like "What are the best materials for a modular kitchen?" or "Help me plan a 5 lakh renovation for my 2 BHK."`;
}

export default function ChatAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(trimmed);
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 600 + Math.random() * 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleSuggestedQuestion = (question: string) => {
    sendMessage(question);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-teal-600 to-teal-500 rounded-t-xl">
        <div className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-full">
          <MessageCircle className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-white">AI Design Assistant</h1>
          <p className="text-sm text-teal-100">Get expert help with interior design, renovation & Vastu</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1">
          <Sparkles className="w-3.5 h-3.5 text-yellow-200" />
          <span className="text-xs text-white font-medium">AI Powered</span>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-slate-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {/* Avatar */}
            <div
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                msg.role === 'assistant'
                  ? 'bg-teal-100 text-teal-600'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {msg.role === 'assistant' ? (
                <Bot className="w-4 h-4" />
              ) : (
                <User className="w-4 h-4" />
              )}
            </div>

            {/* Message Bubble */}
            <div
              className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                msg.role === 'assistant'
                  ? 'bg-white text-slate-700 border border-slate-200 rounded-tl-sm'
                  : 'bg-teal-600 text-white rounded-tr-sm'
              }`}
            >
              {msg.content.split('\n').map((line, i) => {
                if (line.startsWith('**') && line.endsWith('**')) {
                  return (
                    <p key={i} className="font-semibold mt-2 first:mt-0">
                      {line.replace(/\*\*/g, '')}
                    </p>
                  );
                }
                if (line.startsWith('- ')) {
                  return (
                    <p key={i} className="pl-2">
                      {line.replace(/(\*\*.*?\*\*)/g, (match) =>
                        match.replace(/\*\*/g, '')
                      )}
                    </p>
                  );
                }
                return (
                  <p key={i} className="mt-1 first:mt-0">
                    {line.replace(/(\*\*.*?\*\*)/g, (match) =>
                      match.replace(/\*\*/g, '')
                    )}
                  </p>
                );
              })}
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex gap-2.5">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions */}
      {messages.length <= 1 && (
        <div className="px-4 py-3 bg-slate-50 border-t border-slate-100">
          <p className="text-xs text-slate-500 mb-2 font-medium">Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_QUESTIONS.map((question) => (
              <button
                key={question}
                onClick={() => handleSuggestedQuestion(question)}
                className="text-xs px-3 py-1.5 rounded-full bg-white border border-teal-200 text-teal-700 hover:bg-teal-50 hover:border-teal-300 transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="px-4 py-3 border-t border-slate-200 bg-white rounded-b-xl">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about design, budget, Vastu, materials..."
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="flex items-center justify-center w-11 h-11 bg-teal-600 text-white rounded-xl hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
