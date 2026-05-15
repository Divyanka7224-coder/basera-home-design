import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DesignProvider } from './contexts/DesignContext';
import AuthForm from './components/AuthForm';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import SpaceInputPage from './pages/SpaceInput';
import DesignResults from './pages/DesignResults';
import Editor from './pages/Editor';
import Marketplace from './pages/Marketplace';
import ChatAssistant from './pages/ChatAssistant';
import BudgetEstimator from './pages/BudgetEstimator';
import About from './pages/About';
import HelpCenter from './pages/HelpCenter';
import DesignGallery from './pages/DesignGallery';
import AdminDesigns from './pages/AdminDesigns';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
      </div>
    );
  }
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
      </div>
    );
  }
  if (user) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/auth" element={<PublicRoute><AuthForm /></PublicRoute>} />
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="new" element={<SpaceInputPage />} />
        <Route path="results" element={<DesignResults />} />
        <Route path="editor" element={<Editor />} />
        <Route path="editor/:id" element={<Editor />} />
        <Route path="budget" element={<BudgetEstimator />} />
        <Route path="marketplace" element={<Marketplace />} />
        <Route path="chat" element={<ChatAssistant />} />
        <Route path="gallery" element={<DesignGallery />} />
        <Route path="admin-designs" element={<AdminDesigns />} />
        <Route path="about" element={<About />} />
        <Route path="help" element={<HelpCenter />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DesignProvider>
          <AppRoutes />
        </DesignProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
