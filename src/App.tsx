import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Login } from './components/Login';
import { Home } from './components/Home';
import { CommunityList } from './components/CommunityList';
import { Admin } from './components/Admin';
import { Config } from './components/Config';
import { mockCommunities, Community, Server } from './data/mockData';

function AppContent() {
  const { currentUser } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');
  const [communities, setCommunities] = useState<Community[]>(mockCommunities);
  const [servers, setServers] = useState<Server[]>(
    mockCommunities.map(c => ({
      id: c.id,
      platform: c.type,
      name: c.name,
      url: c.url,
      description: c.description,
      image: c.image,
      members: c.members
    }))
  );

  const handleAddServer = (server: Server) => {
    setServers(prev => [...prev, server]);
    const newCommunity: Community = {
      id: server.id,
      name: server.name,
      type: server.platform,
      members: server.members,
      url: server.url,
      description: server.description,
      image: server.image
    };
    setCommunities(prev => [...prev, newCommunity]);
  };

  const handleEditServer = (server: Server) => {
    setServers(prev => prev.map(s => s.id === server.id ? server : s));
    setCommunities(prev => prev.map(c => c.id === server.id ? {
      id: server.id,
      name: server.name,
      type: server.platform,
      members: server.members,
      url: server.url,
      description: server.description,
      image: server.image
    } : c));
  };

  const handleDeleteServer = (id: string) => {
    setServers(prev => prev.filter(s => s.id !== id));
    setCommunities(prev => prev.filter(c => c.id !== id));
  };

  const totalMembers = communities.reduce((sum, c) => sum + c.members, 0);

  if (!currentUser) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />

      {currentPage === 'home' && (
        <Home totalServers={communities.length} totalMembers={totalMembers} />
      )}

      {currentPage === 'servers' && (
        <CommunityList communities={communities} />
      )}

      {currentPage === 'admin' && (currentUser.role === 'Admin' || currentUser.role === 'Staff') && (
        <Admin
          servers={servers}
          onAddServer={handleAddServer}
          onEditServer={handleEditServer}
          onDeleteServer={handleDeleteServer}
        />
      )}

      {currentPage === 'config' && <Config />}

      <footer className="bg-gray-900 border-t border-gray-800 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">© 2025 Gestor de Comunidades</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
