import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LayoutDashboard, Ruler, Store, MessageCircle, LogOut, Hop as Home, Menu, X, Info, Circle as HelpCircle, Image } from 'lucide-react';

const mainNavItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/new', label: 'New Design', icon: Ruler },
  { to: '/gallery', label: 'Design Gallery', icon: Image },
  { to: '/marketplace', label: 'Marketplace', icon: Store },
  { to: '/chat', label: 'AI Assistant', icon: MessageCircle },
];

const footerNavItems = [
  { to: '/about', label: 'About Us', icon: Info },
  { to: '/help', label: 'Help Center', icon: HelpCircle },
];

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-teal-500/10 text-teal-400'
        : 'text-slate-400 hover:text-white hover:bg-white/5'
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-teal-500/10 text-teal-400'
        : 'text-slate-300 hover:text-white hover:bg-white/5'
    }`;

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Branding */}
      <div className="px-4 py-5 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="flex items-center gap-2">
          <Home className="h-7 w-7 text-teal-400" />
          <span className="text-lg font-bold text-white tracking-tight">Basera</span>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {mainNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={linkClass}
            onClick={() => setMobileMenuOpen(false)}
          >
            <item.icon className="h-5 w-5 shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer Nav */}
      <div className="px-3 py-2 border-t border-slate-700/50 space-y-1">
        {footerNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={linkClass}
            onClick={() => setMobileMenuOpen(false)}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            <span className="text-xs">{item.label}</span>
          </NavLink>
        ))}
      </div>

      {/* User Info & Sign Out */}
      <div className="px-3 py-3 border-t border-slate-700/50">
        {user && (
          <div className="px-3 py-2 mb-2">
            <p className="text-sm font-medium text-white truncate">{user.email}</p>
          </div>
        )}
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col bg-slate-900 border-r border-slate-800">
        {sidebarContent}
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Home className="h-6 w-6 text-teal-400" />
          <span className="text-base font-bold text-white tracking-tight">Basera</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-30 top-[52px] bg-slate-900/95 backdrop-blur-sm">
          <nav className="px-3 py-4 space-y-1">
            {mainNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={mobileLinkClass}
                onClick={() => setMobileMenuOpen(false)}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="px-3 py-2 border-t border-slate-700/50 space-y-1">
            {footerNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={mobileLinkClass}
                onClick={() => setMobileMenuOpen(false)}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span className="text-xs">{item.label}</span>
              </NavLink>
            ))}
          </div>

          <div className="px-3 py-3 border-t border-slate-700/50">
            {user && (
              <div className="px-3 py-2 mb-2">
                <p className="text-sm font-medium text-white truncate">{user.email}</p>
              </div>
            )}
            <button
              onClick={handleSignOut}
              className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="lg:pl-64 bg-slate-50 min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}
