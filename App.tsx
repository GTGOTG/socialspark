import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/layout/Header';
import LoginForm from './components/auth/LoginForm';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import AICreator from './pages/AICreator';
import Calendar from './pages/Calendar';
import Analytics from './pages/Analytics';
import Community from './pages/Community';
import MyStudio from './pages/MyStudio';
import PhotoLibrary from './pages/PhotoLibrary';
import HelpPanel from './components/ui/HelpPanel';
import { AdProvider } from './context/AdContext';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [lightbulbEnabled, setLightbulbEnabled] = useState(true);
  const [loginError, setLoginError] = useState('');
  const [helpContent, setHelpContent] = useState('');
  const [showHelpPanel, setShowHelpPanel] = useState(false);

  const handleLogin = (username: string, password: string) => {
    // For demo purposes, hardcoded credentials
    if (username === 'admin' && password === 'admin123') {
      setIsLoggedIn(true);
      setIsAdmin(true);
      setLoginError('');
    } else {
      setLoginError('Invalid username or password. Try admin/admin123');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdmin(false);
  };

  const toggleLightbulb = () => {
    setLightbulbEnabled(!lightbulbEnabled);
  };

  const showHelp = (content: string) => {
    if (lightbulbEnabled) {
      setHelpContent(content);
      setShowHelpPanel(true);
    }
  };

  const closeHelp = () => {
    setShowHelpPanel(false);
  };

  return (
    <AdProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Header 
            isLoggedIn={isLoggedIn} 
            isAdmin={isAdmin} 
            onLogout={handleLogout} 
            lightbulbEnabled={lightbulbEnabled}
            onToggleLightbulb={toggleLightbulb}
          />
          
          <main className="flex-grow">
            <Routes>
              <Route path="/login" element={
                isLoggedIn ? 
                  <Navigate to="/admin" /> : 
                  <div className="max-w-7xl mx-auto px-4 py-12">
                    <LoginForm onLogin={handleLogin} error={loginError} />
                  </div>
              } />
              
              <Route path="/" element={<Dashboard showHelp={showHelp} />} />
              
              <Route path="/admin" element={
                isLoggedIn && isAdmin ? 
                  <AdminPanel showHelp={showHelp} /> : 
                  <Navigate to="/login" />
              } />
              
              <Route path="/ai-creator" element={<AICreator showHelp={showHelp} />} />
              <Route path="/calendar" element={<Calendar showHelp={showHelp} />} />
              <Route path="/analytics" element={<Analytics showHelp={showHelp} />} />
              <Route path="/community" element={<Community showHelp={showHelp} />} />
              <Route path="/studio" element={<MyStudio showHelp={showHelp} />} />
              <Route path="/photo-library" element={<PhotoLibrary showHelp={showHelp} />} />
            </Routes>
          </main>
          
          {showHelpPanel && (
            <HelpPanel content={helpContent} onClose={closeHelp} />
          )}
        </div>
      </Router>
    </AdProvider>
  );
}

export default App;
