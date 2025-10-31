import { useState } from 'react';
import { Users, Shield, Server, Plus, Edit, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Container } from './Container';
import { Server as ServerType } from '../data/mockData';

interface AdminProps {
  servers: ServerType[];
  onAddServer: (server: ServerType) => void;
  onEditServer: (server: ServerType) => void;
  onDeleteServer: (id: string) => void;
}

export const Admin = ({ servers, onAddServer, onEditServer, onDeleteServer }: AdminProps) => {
  const { users, updateUserRole } = useAuth();
  const [activeTab, setActiveTab] = useState<'users' | 'roles' | 'servers'>('users');
  const [showServerForm, setShowServerForm] = useState(false);
  const [editingServer, setEditingServer] = useState<ServerType | null>(null);
  const [formData, setFormData] = useState({
    platform: 'Kick' as 'Kick' | 'Discord',
    name: '',
    url: '',
    description: '',
    image: '',
    members: 0
  });

  const handleSubmitServer = (e: React.FormEvent) => {
    e.preventDefault();
    const serverData: ServerType = {
      id: editingServer?.id || Date.now().toString(),
      ...formData
    };

    if (editingServer) {
      onEditServer(serverData);
    } else {
      onAddServer(serverData);
    }

    setShowServerForm(false);
    setEditingServer(null);
    setFormData({
      platform: 'Kick',
      name: '',
      url: '',
      description: '',
      image: '',
      members: 0
    });
  };

  const handleEditServer = (server: ServerType) => {
    setEditingServer(server);
    setFormData({
      platform: server.platform,
      name: server.name,
      url: server.url,
      description: server.description,
      image: server.image,
      members: server.members
    });
    setShowServerForm(true);
  };

  return (
    <Container>
      <div className="bg-gray-800 rounded-lg shadow-xl border border-red-600">
        <div className="border-b border-gray-700 p-6">
          <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Shield className="text-red-500" />
            <span>Panel de Administración</span>
          </h2>
        </div>

        <div className="flex border-b border-gray-700">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
              activeTab === 'users'
                ? 'bg-gray-900 text-white border-b-2 border-red-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Users size={20} />
            <span>Usuarios</span>
          </button>
          <button
            onClick={() => setActiveTab('roles')}
            className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
              activeTab === 'roles'
                ? 'bg-gray-900 text-white border-b-2 border-red-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Shield size={20} />
            <span>Gestión de Roles</span>
          </button>
          <button
            onClick={() => setActiveTab('servers')}
            className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
              activeTab === 'servers'
                ? 'bg-gray-900 text-white border-b-2 border-red-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Server size={20} />
            <span>Gestión de Servidores</span>
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'users' && (
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Usuarios Registrados</h3>
              <div className="space-y-3">
                {users.map(user => (
                  <div key={user.id} className="bg-gray-900 p-4 rounded-lg flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
                      <div>
                        <p className="text-white font-medium">{user.name}</p>
                        <p className="text-gray-400 text-sm">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className={`px-3 py-1 rounded text-xs font-bold ${
                        user.role === 'Admin' ? 'bg-red-600 text-white' :
                        user.role === 'Staff' ? 'bg-yellow-600 text-white' :
                        'bg-blue-600 text-white'
                      }`}>
                        {user.role}
                      </span>
                      <span className={`w-3 h-3 rounded-full ${user.isConnected ? 'bg-green-500' : 'bg-gray-500'}`}></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'roles' && (
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Gestión de Roles</h3>
              <div className="space-y-3">
                {users.map(user => (
                  <div key={user.id} className="bg-gray-900 p-4 rounded-lg flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
                      <div>
                        <p className="text-white font-medium">{user.name}</p>
                        <p className="text-gray-400 text-sm">{user.email}</p>
                      </div>
                    </div>
                    <select
                      value={user.role}
                      onChange={(e) => updateUserRole(user.id, e.target.value as 'User' | 'Staff' | 'Admin')}
                      className="bg-gray-800 text-white px-4 py-2 rounded-md border border-gray-700 focus:ring-2 focus:ring-red-500 outline-none"
                    >
                      <option value="User">User</option>
                      <option value="Staff">Staff</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'servers' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Gestión de Servidores</h3>
                <button
                  onClick={() => {
                    setShowServerForm(true);
                    setEditingServer(null);
                    setFormData({
                      platform: 'Kick',
                      name: '',
                      url: '',
                      description: '',
                      image: '',
                      members: 0
                    });
                  }}
                  className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors"
                >
                  <Plus size={20} />
                  <span>Crear Servidor</span>
                </button>
              </div>

              {showServerForm && (
                <div className="bg-gray-900 p-6 rounded-lg mb-6 border border-gray-700">
                  <h4 className="text-lg font-semibold text-white mb-4">
                    {editingServer ? 'Editar Servidor' : 'Nuevo Servidor'}
                  </h4>
                  <form onSubmit={handleSubmitServer} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Plataforma</label>
                      <select
                        value={formData.platform}
                        onChange={(e) => setFormData({...formData, platform: e.target.value as 'Kick' | 'Discord'})}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white outline-none"
                        required
                      >
                        <option value="Kick">Kick</option>
                        <option value="Discord">Discord</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Nombre del servidor</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">URL del canal</label>
                      <input
                        type="url"
                        value={formData.url}
                        onChange={(e) => setFormData({...formData, url: e.target.value})}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Descripción</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white outline-none"
                        rows={3}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Imagen de portada (URL)</label>
                      <input
                        type="url"
                        value={formData.image}
                        onChange={(e) => setFormData({...formData, image: e.target.value})}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Número de miembros</label>
                      <input
                        type="number"
                        value={formData.members}
                        onChange={(e) => setFormData({...formData, members: parseInt(e.target.value) || 0})}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white outline-none"
                        required
                      />
                    </div>
                    <div className="flex space-x-3">
                      <button
                        type="submit"
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-md transition-colors"
                      >
                        {editingServer ? 'Actualizar' : 'Crear'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowServerForm(false);
                          setEditingServer(null);
                        }}
                        className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-md transition-colors"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="space-y-3">
                {servers.map(server => (
                  <div key={server.id} className="bg-gray-900 p-4 rounded-lg flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <img src={server.image} alt={server.name} className="w-16 h-16 rounded object-cover" />
                      <div>
                        <p className="text-white font-medium">{server.name}</p>
                        <p className="text-gray-400 text-sm">{server.platform} • {server.members.toLocaleString()} miembros</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditServer(server)}
                        className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => onDeleteServer(server.id)}
                        className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
};
