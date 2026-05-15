import { Hop as Home, Users, Target, Award, Globe, Leaf, Sparkles, Shield, TrendingUp, Heart, ArrowRight, CircleCheck as CheckCircle2 } from 'lucide-react';

const stats = [
  { icon: Target, value: '50,000+', label: 'Designs Created' },
  { icon: Users, value: '12,000+', label: 'Happy Users' },
  { icon: Globe, value: '200+', label: 'Cities Covered' },
  { icon: Award, value: '4.8', label: 'User Rating' },
];

const values = [
  {
    icon: Sparkles,
    title: 'Design for Everyone',
    description: 'We believe beautiful spaces should not be a luxury. Basera makes professional interior design accessible to every Indian homeowner, regardless of budget or expertise.',
  },
  {
    icon: Leaf,
    title: 'Sustainability First',
    description: 'Every design recommendation considers eco-friendly materials, energy efficiency, and sustainable practices. We are committed to building greener homes for a better tomorrow.',
  },
  {
    icon: Shield,
    title: 'Trust & Transparency',
    description: 'From accurate cost estimates to verified vendor connections, we ensure every step of your home improvement journey is honest, clear, and reliable.',
  },
  {
    icon: Globe,
    title: 'Built for India',
    description: 'Designed with Indian homes, climates, and lifestyles in mind. Our templates, materials, and pricing reflect the real needs of Indian families across every city and tier.',
  },
];

const features = [
  'AI-powered room design generation from simple descriptions',
  'Curated library of 5,000+ India-specific design templates',
  'Real-time budget estimation with local material pricing',
  'One-click renovation planning and contractor matching',
  'Vastu-friendly layout suggestions and compliance checks',
  'AR-powered room visualization for realistic previews',
  'Verified vendor marketplace with transparent pricing',
  'Multi-language support in 8 Indian languages',
  'Collaborative design sharing with family and friends',
];

const team = [
  {
    name: 'Arjun Mehta',
    role: 'Founder & CEO',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Former architect with 12 years of experience in residential design across India.',
  },
  {
    name: 'Priya Sharma',
    role: 'Head of Design',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Award-winning interior designer who has transformed 2,000+ homes across 15 cities.',
  },
  {
    name: 'Rahul Verma',
    role: 'CTO',
    image: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'AI/ML specialist from IIT Delhi, building intelligent design systems for_SCALE.',
  },
  {
    name: 'Ananya Iyer',
    role: 'Head of Operations',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Operations leader ensuring seamless vendor partnerships and customer satisfaction.',
  },
];

const timeline = [
  {
    year: '2023',
    title: 'The Beginning',
    description: 'Basera was born from a simple idea — every Indian home deserves great design. Founded in Bangalore with a 3-member team.',
  },
  {
    year: '2024',
    title: 'Growth & Innovation',
    description: 'Launched AI design engine, reached 5,000 users, and expanded to 50 cities. Secured seed funding to accelerate product development.',
  },
  {
    year: '2025',
    title: 'Scaling Impact',
    description: 'Crossed 50,000 designs, launched renovation marketplace, and partnered with 500+ verified vendors across India.',
  },
  {
    year: '2026',
    title: 'The Future',
    description: 'Expanding to 500+ cities, launching AR visualization, and building the largest home design community in India.',
  },
  {
    year: '2027',
    title: 'Going Global',
    description: 'Expanding beyond India to bring design intelligence to homeowners worldwide — featuring Japanese minimalism, Scandinavian simplicity, Mediterranean warmth, Moroccan artistry, and design traditions from every corner of the world.',
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[480px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/2088125/pexels-photo-2088125.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Basera Cover"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/85 via-teal-800/75 to-blue-900/80" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Home className="w-12 h-12 text-white" />
            <span className="text-3xl font-bold text-white tracking-tight">Basera</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
            Designing Spaces, Building Dreams
          </h1>
          <p className="text-lg text-teal-100 max-w-2xl mx-auto">
            We are on a mission to make beautiful, professional home design accessible to every Indian homeowner.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl shadow-sm p-6 text-center border border-gray-100 hover:shadow-md transition-shadow"
            >
              <stat.icon className="w-8 h-8 text-teal-600 mx-auto mb-3" />
              <div className="text-3xl font-extrabold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 text-teal-600 font-semibold mb-4">
              <Target className="w-5 h-5" />
              <span>Our Mission</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
              Solving the Design Gap for Indian Homeowners
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              For millions of Indian homeowners, creating a beautiful living space means either hiring expensive designers or settling for generic, uninspired rooms. The gap between aspiration and execution is enormous — and we are here to close it.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Basera bridges this gap by combining AI-powered design intelligence with deep understanding of Indian homes, climates, lifestyles, and budgets. Whether you are renovating a 1BHK in Mumbai or building a villa in Chandigarh, we make professional design accessible.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our platform democratizes interior design — turning complex decisions into simple, joyful experiences. No more guesswork, no more overspending, just beautiful spaces that truly feel like home.
            </p>
          </div>
          <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-8 border border-teal-100">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <TrendingUp className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">The Problem</h4>
                  <p className="text-sm text-gray-600 mt-1">85% of Indian homeowners lack access to professional interior design services.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <Heart className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Our Approach</h4>
                  <p className="text-sm text-gray-600 mt-1">AI-driven design that understands Indian contexts — climates, cultures, and costs.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <Award className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">The Impact</h4>
                  <p className="text-sm text-gray-600 mt-1">Users save an average of 40% on design costs while achieving professional-quality results.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-2 text-teal-600 font-semibold mb-3">
              <Heart className="w-5 h-5" />
              <span>Our Values</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">What We Stand For</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-md transition-shadow group"
              >
                <div className="bg-teal-100 rounded-xl p-3 w-fit mb-4 group-hover:bg-teal-200 transition-colors">
                  <value.icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Checklist Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 text-teal-600 font-semibold mb-3">
            <Sparkles className="w-5 h-5" />
            <span>What You Get</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Everything You Need to Design Your Dream Home</h2>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10">
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-5">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 leading-relaxed">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-2 text-teal-600 font-semibold mb-3">
              <Users className="w-5 h-5" />
              <span>Our Team</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">The People Behind Basera</h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              A passionate team of designers, engineers, and dreamers working to transform how India designs homes.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100 hover:shadow-md transition-shadow"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover ring-4 ring-teal-100"
                />
                <h3 className="text-lg font-extrabold text-gray-900">{member.name}</h3>
                <p className="text-sm text-teal-600 font-medium mb-3">{member.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 text-teal-600 font-semibold mb-3">
            <TrendingUp className="w-5 h-5" />
            <span>Our Journey</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">From Idea to Impact</h2>
        </div>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-teal-200 hidden md:block" />
          <div className="space-y-8 md:space-y-0">
            {timeline.map((item, index) => (
              <div key={item.year} className="relative md:flex items-center md:mb-12">
                {/* Left side - odd items */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:order-2'}`}>
                  <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-6 ${index % 2 === 0 ? '' : 'md:ml-auto'}`}>
                    <span className="inline-block bg-teal-600 text-white text-sm font-bold px-3 py-1 rounded-full mb-3">
                      {item.year}
                    </span>
                    <h3 className="text-lg font-extrabold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
                {/* Center dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-teal-600 rounded-full ring-4 ring-teal-100 z-10" />
                {/* Right spacer - odd items */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:order-2' : 'md:pr-12'}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Scope - Going Global */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-2 text-teal-600 font-semibold mb-3">
              <Globe className="w-5 h-5" />
              <span>Coming Soon</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">From India to the World</h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              Basera is evolving. While our roots are in Indian design traditions, we are building a platform that celebrates home design from every culture and country.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { region: 'East Asia', styles: 'Japanese minimalism, Chinese courtyard homes, Korean Hanok', icon: '🏯' },
              { region: 'Scandinavia', styles: 'Nordic simplicity, hygge comfort, natural wood finishes', icon: '🌲' },
              { region: 'Mediterranean', styles: 'Greek island whites, Italian villa warmth, Spanish tiles', icon: '🏛️' },
              { region: 'Middle East', styles: 'Moroccan zellige, Arabian arches, Persian geometric art', icon: '🕌' },
              { region: 'Africa', styles: 'Afrocentric patterns, mudcloth textures, Sahelian earth tones', icon: '🌍' },
              { region: 'Americas', styles: 'Mid-century modern, Latin American color, Craftsman bungalow', icon: '🌎' },
            ].map((item) => (
              <div
                key={item.region}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-extrabold text-gray-900 mb-2">{item.region}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.styles}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 mt-8 text-sm">
            International design support is on our roadmap. Stay tuned as we bring global design traditions to every homeowner.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-600 to-blue-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Design Your Dream Space?
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Join 12,000+ homeowners who have transformed their spaces with Basera. Start designing for free today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/new"
              className="inline-flex items-center gap-2 bg-white text-teal-600 font-semibold px-8 py-3.5 rounded-2xl hover:bg-teal-50 transition-colors shadow-sm"
            >
              Start Designing
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/help"
              className="inline-flex items-center gap-2 border-2 border-white/30 text-white font-semibold px-8 py-3.5 rounded-2xl hover:bg-white/10 transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}