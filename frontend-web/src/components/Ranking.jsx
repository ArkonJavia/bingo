import React from 'react';
import { Trophy } from 'lucide-react';

export default function Ranking({ winners }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-yellow-100 p-4 rounded-full mb-4">
            <Trophy className="text-yellow-600 w-12 h-12" />
          </div>
          <h2 className="text-3xl font-black text-gray-800">BINGO!</h2>
          <p className="text-gray-500">Temos vencedores na sala!</p>
        </div>

        <div className="space-y-3">
          {winners.map((winner, index) => (
            <div
              key={winner.id}
              className={`flex items-center justify-between p-4 rounded-xl border-2
                ${index === 0 ? 'bg-yellow-50 border-yellow-200' : 'bg-gray-50 border-gray-100'}`}
            >
              <div className="flex items-center">
                <span className={`text-xl font-bold mr-4 ${index === 0 ? 'text-yellow-600' : 'text-gray-400'}`}>
                  #{index + 1}
                </span>
                <span className="font-semibold text-gray-700">{winner.name}</span>
              </div>
              <span className="text-xs text-gray-400">
                {new Date(winner.timestamp).toLocaleTimeString()}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={() => window.location.reload()}
          className="mt-8 w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
        >
          Jogar Novamente
        </button>
      </div>
    </div>
  );
}
