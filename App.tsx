
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { User } from './types';
import AuthPage from './components/AuthPage';
import HomePage from './components/HomePage';
import MyBoardsPage from './components/MyBoardsPage';
import BoardEditorPage from './components/BoardEditorPage';
import Header from './components/Header';

// A protected route component
const ProtectedRoute = ({ children, user, onLogout }: { children: React.ReactNode; user: User | null, onLogout: () => void }) => {
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  return (
      <>
          <Header user={user} onLogout={onLogout} />
          <main className="pt-16 bg-gray-50 min-h-screen">
              {children}
          </main>
      </>
  );
};

// BoardEditor has a different layout (no padding, full screen)
const BoardEditorLayout = ({ children, user }: { children: React.ReactNode; user: User | null }) => {
    if (!user) {
        return <Navigate to="/auth" replace />;
    }
    return <>{children}</>;
}


const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check for a logged-in user in localStorage for demo purposes
    const storedUser = localStorage.getItem('inspiraUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else if (location.pathname !== '/auth') {
       navigate('/auth');
    }
  }, [navigate, location.pathname]);
  
  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('inspiraUser', JSON.stringify(loggedInUser));
  };
  
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('inspiraUser');
  };

  return (
    <div className="bg-white">
      <Routes>
        <Route path="/auth" element={<AuthPage onLogin={handleLogin} />} />
        
        <Route path="/" element={
            <ProtectedRoute user={user} onLogout={handleLogout}>
                <HomePage />
            </ProtectedRoute>
        } />

        <Route path="/boards" element={
            <ProtectedRoute user={user} onLogout={handleLogout}>
                <MyBoardsPage />
            </ProtectedRoute>
        } />
        
        <Route path="/board/:boardId" element={
            <BoardEditorLayout user={user}>
                <BoardEditorPage />
            </BoardEditorLayout>
        } />
        
        <Route path="*" element={<Navigate to={user ? "/" : "/auth"} />} />
      </Routes>
    </div>
  );
};

export default App;
