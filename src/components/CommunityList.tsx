import { useState } from 'react';
import { CommunityCard } from './CommunityCard';
import { Container } from './Container';
import { Community } from '../data/mockData';

interface CommunityListProps {
  communities: Community[];
}

export const CommunityList = ({ communities }: CommunityListProps) => {
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [filter, setFilter] = useState<'All' | 'Kick' | 'Discord'>('All');

  const filteredCommunities = communities.filter(c =>
    filter === 'All' ? true : c.type === filter
  );

  if (selectedCommunity) {
    return (
      <Container>
        <div className="bg-gray-800 rounded-lg overflow-hidden shadow-xl border-2 border-gray-700">
          <div className="relative h-64 overflow-hidden">
            <img
              src={selectedCommunity.image}
              alt={selectedCommunity.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4">
              <h2 className="text-3xl font-bold text-white mb-2">{selectedCommunity.name}</h2>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${
                selectedCommunity.type === 'Kick' ? 'bg-green-500 text-black' : 'bg-indigo-500 text-white'
              }`}>
                {selectedCommunity.type}
              </span>
            </div>
          </div>

          <div className="p-8">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">Descripción</h3>
              <p className="text-gray-300 leading-relaxed">{selectedCommunity.description}</p>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">Información</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-900 p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Miembros</p>
                  <p className="text-white text-2xl font-bold">{selectedCommunity.members.toLocaleString()}</p>
                </div>
                <div className="bg-gray-900 p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Plataforma</p>
                  <p className="text-white text-2xl font-bold">{selectedCommunity.type}</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setSelectedCommunity(null)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-md transition-colors"
              >
                Volver
              </button>
              <button
                onClick={() => window.open(selectedCommunity.url, '_blank')}
                className={`flex-1 font-medium py-3 px-6 rounded-md transition-colors ${
                  selectedCommunity.type === 'Kick'
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                Unirse Ahora
              </button>
            </div>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">Comunidades Disponibles</h2>
        <div className="flex space-x-4">
          <button
            onClick={() => setFilter('All')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              filter === 'All'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            Todas ({communities.length})
          </button>
          <button
            onClick={() => setFilter('Kick')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              filter === 'Kick'
                ? 'bg-green-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            Kick ({communities.filter(c => c.type === 'Kick').length})
          </button>
          <button
            onClick={() => setFilter('Discord')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              filter === 'Discord'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            Discord ({communities.filter(c => c.type === 'Discord').length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCommunities.map((community) => (
          <CommunityCard
            key={community.id}
            community={community}
            onSelect={setSelectedCommunity}
          />
        ))}
      </div>
    </Container>
  );
};
