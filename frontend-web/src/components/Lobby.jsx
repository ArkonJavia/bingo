import React from 'react';
import { Users } from 'lucide-react';

export default function Lobby({ room, isHost, onStart }) {
  if (!room) return null;

  return (
    <div className="bg-white p-8 rounded shadow-md mt-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Sala: <span className="text-blue-600">{room.roomCode}</span></h2>
        <div className="flex items-center text-gray-600">
          <Users size={20} className="mr-2" />
          <span>{room.players.length} Jogadores</span>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold mb-2">Jogadores:</h3>
        <ul className="grid grid-cols-2 gap-2">
          {room.players.map(player => (
            <li key={player.id} className="bg-gray-100 p-2 rounded flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              {player.name} {player.id === room.hostId && <span className="text-xs text-blue-500 ml-1">(Host)</span>}
            </li>
          ))}
        </ul>
      </div>

      {isHost ? (
        <button
          onClick={onStart}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
        >
          Iniciar Partida
        </button>
      ) : (
        <div className="text-center p-4 bg-yellow-50 text-yellow-700 rounded border border-yellow-200">
          Aguardando o host iniciar a partida...
        </div>
      )}
    </div>
  );
}
