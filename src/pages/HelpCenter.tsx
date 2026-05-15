import { useState } from 'react';
import { Search, ChevronDown, ChevronRight, BookOpen, Video, MessageCircle, Mail, Phone, Clock, FileText, LayoutDashboard, Ruler, Store, Wrench, DollarSign, ArrowRight, ExternalLink, Circle as HelpCircle } from 'lucide-react';

const quickGuides = [
  {
    icon: LayoutDashboard,
    title: 'Getting Started with Basera',
    description: 'Learn the basics of navigating the platform and setting up your first project.',
    readTime: '5 min read',
    color: 'bg-teal-100 text-teal-600',
  },
  {
    icon: Ruler,
    title: 'Creating Your First Design',
    description: 'Step-by-step guide to generating AI-powered room designs from scratch.',
    readTime: '8 min read',
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    icon: Wrench,
    title: 'Planning a Renovation',
    description: 'How to use the renovation planner to schedule and manage home improvements.',
    readTime: '6 min read',
    color: 'bg-amber-100 text-amber-600',
  },
  {
    icon: DollarSign,
    title: 'Understanding Budget Estimates',
    description: 'Learn how cost estimates are calculated and how to customize your budget.',
    readTime: '4 min read',
    color: 'bg-rose-100 text-rose-600',
  },
  {
    icon: Store,
    title: 'Buying from the Marketplace',
    description: 'Browse vendors, compare prices, and place orders for materials and services.',
    readTime: '5 min read',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: FileText,
    title: 'Exporting & Sharing Designs',
    description: 'Download your designs, share with family, or send to contractors for quotes.',
    readTime: '3 min read',
    color: 'bg-sky-100 text-sky-600',
  },
];

type FAQCategory = 'all' | 'getting-started' | 'design-editing' | 'renovation' | 'budget-pricing' | 'marketplace';

interface FAQItem {
  question: string;
  answer: string;
  category: FAQCategory;
}

const faqCategories: { key: FAQCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'getting-started', label: 'Getting Started' },
  { key: 'design-editing', label: 'Design & Editing' },
  { key: 'renovation', label: 'Renovation' },
  { key: 'budget-pricing', label: 'Budget & Pricing' },
  { key: 'marketplace', label: 'Marketplace' },
];

const faqs: FAQItem[] = [
  // Getting Started
  {
    question: 'What is Basera and how does it work?',
    answer: 'Basera is an AI-powered home design platform built for Indian homeowners. You describe your room — its size, style preferences, and budget — and our AI generates professional design options instantly. You can then customize, budget, and even connect with vendors to bring your design to life.',
    category: 'getting-started',
  },
  {
    question: 'Is Basera free to use?',
    answer: 'Yes! Basera offers a generous free tier that lets you create up to 5 designs per month, access basic templates, and use the budget estimator. Our Pro plan unlocks unlimited designs, premium templates, AR visualization, and priority support for a nominal monthly fee.',
    category: 'getting-started',
  },
  {
    question: 'How do I create an account?',
    answer: 'Simply click the "Sign Up" button on the homepage. You can register with your email address or use Google login. Once verified, you can immediately start designing your first room. No credit card is required for the free plan.',
    category: 'getting-started',
  },
  {
    question: 'What devices and browsers are supported?',
    answer: 'Basera works on all modern browsers including Chrome, Firefox, Safari, and Edge on both desktop and mobile. For the best experience, we recommend using a desktop browser. Our mobile app is also available on Android and iOS with full feature parity.',
    category: 'getting-started',
  },
  // Design & Editing
  {
    question: 'How do I generate a room design?',
    answer: 'Navigate to the Design page and enter your room details — dimensions, room type (bedroom, kitchen, living room, etc.), preferred style, and budget range. Click "Generate Design" and our AI will present multiple design options. You can iterate by adjusting your preferences.',
    category: 'design-editing',
  },
  {
    question: 'Can I customize the AI-generated designs?',
    answer: 'Absolutely! Once a design is generated, you can modify colors, materials, furniture placement, lighting, and more using our visual editor. Changes update in real-time and the budget estimator adjusts automatically to reflect your customizations.',
    category: 'design-editing',
  },
  {
    question: 'Are the designs Vastu-friendly?',
    answer: 'Yes, Basera includes a Vastu compliance checker. When generating designs, you can enable the Vastu mode, and our AI will suggest layouts that align with Vastu principles. You will also receive specific recommendations for room orientation, entrance placement, and more.',
    category: 'design-editing',
  },
  {
    question: 'Can I upload my own room photos?',
    answer: 'Yes! You can upload photos of your existing room, and our AI will analyze the space and generate redesign options based on your current layout. This is especially useful for renovation projects where you want to visualize changes before making them.',
    category: 'design-editing',
  },
  // Renovation
  {
    question: 'How does the Renovation Planner work?',
    answer: 'The Renovation Planner lets you break your project into phases, set timelines, assign budgets, and track progress. Enter your renovation scope, and Basera will generate a step-by-step plan with estimated durations, material requirements, and cost breakdowns.',
    category: 'renovation',
  },
  {
    question: 'Can Basera connect me with contractors?',
    answer: 'Yes! Our marketplace includes verified contractors, interior designers, and service providers across 200+ Indian cities. Once your design is finalized, you can share it directly with matched contractors for quotes. All vendors are vetted for quality and reliability.',
    category: 'renovation',
  },
  {
    question: 'How do I track renovation progress?',
    answer: 'The Renovation Dashboard provides real-time tracking of your project. You can set milestones, upload progress photos, communicate with your contractor, and track budget spending. Notifications alert you when milestones are reached or if spending exceeds your budget.',
    category: 'renovation',
  },
  {
    question: 'What if I am not satisfied with a contractor?',
    answer: 'Basera offers a dispute resolution process. If a contractor fails to meet agreed standards, you can flag the issue through our platform. Our team mediates between you and the vendor, and we have a satisfaction guarantee policy for all marketplace transactions.',
    category: 'renovation',
  },
  // Budget & Pricing
  {
    question: 'How accurate are the budget estimates?',
    answer: 'Our budget estimates are based on real-time material prices from vendors across India, updated weekly. They include labor costs, material costs, and a contingency buffer. Most users report that actual costs fall within 10-15% of our estimates when using marketplace vendors.',
    category: 'budget-pricing',
  },
  {
    question: 'Can I adjust my budget after seeing a design?',
    answer: 'Yes! The budget estimator is fully interactive. You can swap materials, adjust finishes, or remove items to bring costs within your budget. The tool highlights cost-saving alternatives without compromising on the overall look and feel of your design.',
    category: 'budget-pricing',
  },
  {
    question: 'Does Basera offer financing options?',
    answer: 'We have partnered with leading Indian banks and NBFCs to offer home renovation loans at competitive rates. When viewing your budget estimate, you can check your loan eligibility and get pre-approved offers directly through the platform. EMI calculators are built in.',
    category: 'budget-pricing',
  },
  {
    question: 'Are there any hidden fees?',
    answer: 'No. Basera is transparent about all costs. The free plan has no hidden charges. Pro plan pricing is clearly listed on the pricing page. Marketplace vendor prices include all taxes, and we never add markups — you pay exactly what the vendor charges.',
    category: 'budget-pricing',
  },
  // Marketplace
  {
    question: 'How are vendors verified on the marketplace?',
    answer: 'Every vendor undergoes a thorough verification process including business registration checks, GST validation, reference checks, and a quality audit of their past work. We also monitor ongoing customer reviews and ratings, and vendors below a 4.0 rating are placed on probation.',
    category: 'marketplace',
  },
  {
    question: 'Can I compare prices across vendors?',
    answer: 'Yes! When you view a product or service on the marketplace, you can see pricing from all verified vendors in your city. Sort by price, rating, or delivery time. The comparison view makes it easy to find the best deal without compromising on quality.',
    category: 'marketplace',
  },
];

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FAQCategory>('all');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const filteredFAQs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch =
      searchQuery === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-teal-600 to-blue-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <HelpCircle className="w-10 h-10 text-white" />
            <h1 className="text-3xl md:text-4xl font-bold text-white">Help Center</h1>
          </div>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Find answers to common questions, explore guides, and get the support you need to make the most of Basera.
          </p>
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for help articles, FAQs, and more..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-gray-900 placeholder-gray-400 shadow-lg focus:outline-none focus:ring-2 focus:ring-teal-300 text-base"
            />
          </div>
        </div>
      </section>

      {/* Quick Guides Section */}
      <section className="max-w-6xl mx-auto px-4 -mt-8 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {quickGuides.map((guide) => (
            <div
              key={guide.title}
              className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className={`w-12 h-12 rounded-xl ${guide.color} flex items-center justify-center mb-4`}>
                <guide.icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                {guide.title}
              </h3>
              <p className="text-sm text-gray-600 mb-3 leading-relaxed">{guide.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {guide.readTime}
                </span>
                <ArrowRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 text-teal-600 font-semibold mb-3">
            <MessageCircle className="w-5 h-5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Got Questions? We Have Answers</h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {faqCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => {
                setActiveCategory(cat.key);
                setOpenFAQ(null);
              }}
              className={`px-4 py-2 rounded-2xl text-sm font-medium transition-colors ${
                activeCategory === cat.key
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {filteredFAQs.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <HelpCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No questions found matching your search. Try different keywords.</p>
            </div>
          )}
          {filteredFAQs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-base font-semibold text-gray-900 pr-4">{faq.question}</span>
                {openFAQ === index ? (
                  <ChevronDown className="w-5 h-5 text-teal-500 flex-shrink-0" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openFAQ === index && (
                <div className="px-6 pb-5 border-t border-gray-50">
                  <p className="text-gray-600 leading-relaxed pt-4">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Support Section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 text-teal-600 font-semibold mb-3">
              <MessageCircle className="w-5 h-5" />
              <span>Contact Support</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Still Need Help?</h2>
            <p className="text-gray-600 mt-3 max-w-xl mx-auto">
              Our support team is available to assist you. Choose the method that works best for you.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Live Chat */}
            <div className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-teal-100 rounded-xl p-3 w-fit mx-auto mb-4">
                <MessageCircle className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-extrabold text-gray-900 mb-2">Live Chat</h3>
              <p className="text-sm text-gray-600 mb-4">Chat with our support team in real-time for instant help.</p>
              <p className="text-xs text-gray-400 mb-4 flex items-center justify-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Available Mon-Sat, 9 AM - 8 PM IST
              </p>
              <button className="inline-flex items-center gap-2 bg-teal-600 text-white font-semibold px-5 py-2.5 rounded-2xl text-sm hover:bg-teal-700 transition-colors">
                Start Chat
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Email */}
            <div className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 rounded-xl p-3 w-fit mx-auto mb-4">
                <Mail className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-extrabold text-gray-900 mb-2">Email Support</h3>
              <p className="text-sm text-gray-600 mb-4">Send us a detailed message and we will respond within 24 hours.</p>
              <a
                href="mailto:support@basera.in"
                className="text-sm text-teal-600 font-semibold hover:underline"
              >
                support@basera.in
              </a>
              <p className="text-xs text-gray-400 mt-3 flex items-center justify-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Response within 24 hours
              </p>
            </div>

            {/* Phone */}
            <div className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-amber-100 rounded-xl p-3 w-fit mx-auto mb-4">
                <Phone className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-lg font-extrabold text-gray-900 mb-2">Phone Support</h3>
              <p className="text-sm text-gray-600 mb-4">Speak directly with our support team for urgent issues.</p>
              <a
                href="tel:+911800123456"
                className="text-sm text-teal-600 font-semibold hover:underline"
              >
                +91 1800-123-456
              </a>
              <p className="text-xs text-gray-400 mt-3 flex items-center justify-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Mon-Sat, 9 AM - 6 PM IST
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 text-teal-600 font-semibold mb-3">
            <BookOpen className="w-5 h-5" />
            <span>Resources</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Explore & Learn</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Design Blog */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
            <div className="bg-gradient-to-br from-teal-500 to-blue-500 h-40 flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-white/80" />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-extrabold text-gray-900 mb-2">Design Blog</h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Tips, trends, and inspiration for Indian home design. Read expert articles on room layouts, color schemes, Vastu tips, and budget-friendly makeovers.
              </p>
              <a
                href="/blog"
                className="inline-flex items-center gap-2 text-teal-600 font-semibold text-sm hover:underline"
              >
                Read the Blog
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Video Tutorials */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-500 h-40 flex items-center justify-center">
              <Video className="w-16 h-16 text-white/80" />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-extrabold text-gray-900 mb-2">Video Tutorials</h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Watch step-by-step video guides covering every feature of Basera. From your first design to advanced renovation planning, learn at your own pace.
              </p>
              <a
                href="/tutorials"
                className="inline-flex items-center gap-2 text-teal-600 font-semibold text-sm hover:underline"
              >
                Watch Tutorials
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}