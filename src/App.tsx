import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AuthGate from './components/AuthGate';
import Dashboard from './components/Dashboard';
import Onboarding from './components/Onboarding';
import JobApplication from './components/JobApplication';
import { 
  fetchUserProfileFromDb, 
  upsertUserProfileInDb, 
  updateUserOnboarding, 
  DBUser 
} from './databaseActions';
import { RefreshCw } from 'lucide-react';

export default function App() {
  // Pathname routing state machine
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [user, setUser] = useState<DBUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Sync pathname back/forward button history triggers
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Initialize with real session from Supabase on mount
  useEffect(() => {
    const checkActiveSession = async () => {
      const storedEmail = localStorage.getItem('session_email');
      if (storedEmail) {
        try {
          const profile = await fetchUserProfileFromDb(storedEmail);
          if (profile) {
            setUser(profile);
          }
        } catch (err) {
          console.error("Failed to fetch session profile from Supabase:", err);
        }
      }
      setLoading(false);
    };
    checkActiveSession();
  }, []);

  // Centralized Route Guards and URL synchronization
  useEffect(() => {
    if (loading) return;

    if (!user) {
      // Unauthenticated route guards: force to /auth if trying to access dashboard/onboarding/apply
      if (['/dashboard', '/onboarding', '/apply'].includes(currentPath)) {
        window.history.replaceState({}, '', '/auth');
        setCurrentPath('/auth');
      } else if (!['/', '/auth'].includes(currentPath)) {
        // Fallback for any unsupported routes
        window.history.replaceState({}, '', '/');
        setCurrentPath('/');
      }
    } else {
      // Authenticated route guards
      const hasOnboarded = !!(user.learningWhat?.trim() && user.learningWhy?.trim());
      
      if (!hasOnboarded) {
        // Force incomplete user onto onboarding
        if (currentPath !== '/onboarding') {
          window.history.replaceState({}, '', '/onboarding');
          setCurrentPath('/onboarding');
        }
      } else {
        // Completed user cannot access landing, auth, or onboarding pages
        if (['/onboarding', '/auth', '/'].includes(currentPath)) {
          window.history.replaceState({}, '', '/dashboard');
          setCurrentPath('/dashboard');
        } else if (!['/dashboard', '/apply'].includes(currentPath)) {
          // Force any other invalid route to dashboard
          window.history.replaceState({}, '', '/dashboard');
          setCurrentPath('/dashboard');
        }
      }
    }
  }, [user, currentPath, loading]);

  const handleEnterSystem = () => {
    window.history.pushState({}, '', '/auth');
    setCurrentPath('/auth');
  };

  const handleAuthSuccess = async (userData: { email: string; name: string; avatarSeed: string }) => {
    setLoading(true);
    
    // Save/upsert the user details in Supabase Users table
    const profilePayload: DBUser = {
      email: userData.email,
      name: userData.name,
      avatarSeed: userData.avatarSeed,
      bio: 'Productive systems engineer looking to deploy efficient full-stack logic streams and secure multi-cloud targets.',
      targetRole: 'ai-ml-integration-engineer',
    };

    try {
      await upsertUserProfileInDb(profilePayload);
      localStorage.setItem('session_email', userData.email);
      
      // Fetch latest profile state to verify onboarding fields
      const freshProfile = await fetchUserProfileFromDb(userData.email);
      const activeProfile = freshProfile || profilePayload;
      setUser(activeProfile);
      
      const hasOnboarded = !!(activeProfile.learningWhat?.trim() && activeProfile.learningWhy?.trim());
      if (hasOnboarded) {
        window.history.pushState({}, '', '/dashboard');
        setCurrentPath('/dashboard');
      } else {
        window.history.pushState({}, '', '/onboarding');
        setCurrentPath('/onboarding');
      }
    } catch (err) {
      console.error("Error setting up session in Supabase users table:", err);
      // Fallback local setting to bypass crash
      localStorage.setItem('session_email', userData.email);
      setUser(profilePayload);
      window.history.pushState({}, '', '/onboarding');
      setCurrentPath('/onboarding');
    } finally {
      setLoading(false);
    }
  };

  const handleOnboardingSubmit = async (learningWhat: string, learningWhy: string) => {
    const activeEmail = localStorage.getItem('session_email') || user?.email;
    if (!activeEmail) return;
    const activeName = user?.name || 'Student';
    try {
      const success = await updateUserOnboarding(activeEmail, activeName, learningWhat, learningWhy);
      if (success) {
        // Fetch latest profile from DB to sync the state
        const freshProfile = await fetchUserProfileFromDb(activeEmail);
        if (freshProfile) {
          setUser(freshProfile);
        } else {
          // Fallback update in state if query fails
          setUser(prev => prev ? {
            ...prev,
            learningWhat,
            learning_what: learningWhat,
            learningWhy,
            learning_why: learningWhy,
          } : null);
        }
        
        // Transition directly to dashboard
        window.history.pushState({}, '', '/dashboard');
        setCurrentPath('/dashboard');
      } else {
        throw new Error("Unable to update learning metrics on Supabase database.");
      }
    } catch (err) {
      console.error("Failed to persist onboarding questionnaire data:", err);
      throw err;
    }
  };

  const handleBackToLanding = () => {
    window.history.pushState({}, '', '/');
    setCurrentPath('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('session_email');
    setUser(null);
    window.history.pushState({}, '', '/');
    setCurrentPath('/');
  };

  return (
    <>
      {loading && (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center space-y-4">
          <div className="flex items-center space-x-2 animate-pulse text-[#0D3B66]">
            <RefreshCw className="h-6 w-6 animate-spin text-cyan-500" />
            <span className="text-xs font-black uppercase tracking-widest font-sans">Connecting Safe Supabase Session...</span>
          </div>
        </div>
      )}

      {!loading && currentPath === '/' && (
        <LandingPage onEnter={handleEnterSystem} />
      )}
      
      {!loading && currentPath === '/auth' && (
        <AuthGate onSuccess={handleAuthSuccess} onBack={handleBackToLanding} />
      )}
      
      {!loading && currentPath === '/onboarding' && user && (
        <Onboarding 
          user={user} 
          onSubmit={handleOnboardingSubmit} 
          onLogout={handleLogout}
        />
      )}
      
      {!loading && currentPath === '/dashboard' && user && (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
      
      {!loading && currentPath === '/apply' && user && (
        <JobApplication 
          user={user} 
          onBack={() => {
            window.history.pushState({}, '', '/dashboard');
            window.dispatchEvent(new PopStateEvent('popstate'));
          }}
        />
      )}
    </>
  );
}
