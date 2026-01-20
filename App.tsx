
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { SignIn } from './pages/SignIn';
import { SignUp } from './pages/SignUp';
import { Landing } from './pages/Landing';
import { AdminDashboard } from './pages/AdminDashboard';
import { UserDashboard } from './pages/UserDashboard';
import { ModeratorDashboard } from './pages/ModeratorDashboard';
import { Unauthorized } from './pages/Unauthorized';
import { authService } from './services/authService';
import { UserProfile, UserRole } from './types';

type ViewState = 'landing' | 'signin' | 'signup' | 'admin' | 'moderator' | 'dashboard' | 'unauthorized';
type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<ViewState>('landing');
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('portal_theme');
    return (saved as Theme) || 'light';
  });

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      routeToDashboard(currentUser);
    }
    setLoading(false);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('portal_theme', newTheme);
  };

  const routeToDashboard = (u: UserProfile) => {
    if (u.role === UserRole.ADMIN) setCurrentView('admin');
    else if (u.role === UserRole.MODERATOR) setCurrentView('moderator');
    else setCurrentView('dashboard');
  };

  const handleLogout = () => {
    authService.signOut();
    setUser(null);
    setCurrentView('landing');
  };

  const handleLoginSuccess = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
    routeToDashboard(loggedInUser);
  };

  const navigate = (view: ViewState) => {
    setCurrentView(view);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Decrypting Workspace...</p>
        </div>
      </div>
    );
  }

  let content;
  switch (currentView) {
    case 'landing':
      content = <Landing onNavigate={navigate} />;
      break;
    case 'signin':
      content = <SignIn onSuccess={handleLoginSuccess} onNavigate={navigate} />;
      break;
    case 'signup':
      content = <SignUp onNavigate={navigate} />;
      break;
    case 'admin':
      content = user?.role === UserRole.ADMIN ? <AdminDashboard /> : <Unauthorized onNavigate={navigate} />;
      break;
    case 'moderator':
      content = user?.role === UserRole.MODERATOR || user?.role === UserRole.ADMIN ? <ModeratorDashboard /> : <Unauthorized onNavigate={navigate} />;
      break;
    case 'dashboard':
      content = user ? <UserDashboard user={user} /> : <SignIn onSuccess={handleLoginSuccess} onNavigate={navigate} />;
      break;
    case 'unauthorized':
      content = <Unauthorized onNavigate={navigate} />;
      break;
    default:
      content = <Landing onNavigate={navigate} />;
  }

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500`}>
      <Navbar user={user} onLogout={handleLogout} onNavigate={navigate} theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-1 px-6 py-10 animate-in fade-in duration-700">
        {content}
      </main>
      
      <footer className="px-10 py-6 border-t border-slate-200/20 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          © 2024 SecureRBAC AI Identity Systems
        </p>
        <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Cloud Sync Active
          </span>
          <span className="dark:text-indigo-400 text-indigo-600">v2.4.0 Stable</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
