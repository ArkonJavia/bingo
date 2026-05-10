import React, { useState, useEffect } from 'react';

export default function Game({ room, playerName, onBingo }) {
  const [card, setCard] = useState([]);
  const [marked, setMarked] = useState(new Array(25).fill(false));
  const [hasBingo, setHasBingo] = useState(false);

  useEffect(() => {
    // Shuffle and pick 25 words
    const shuffled = [...room.wordSet].sort(() => 0.5 - Math.random());
    setCard(shuffled.slice(0, 25));
  }, [room.wordSet]);

  const toggleMark = (index) => {
    const newMarked = [...marked];
    newMarked[index] = !newMarked[index];
    setMarked(newMarked);
    checkBingo(newMarked);
  };

  const checkBingo = (currentMarked) => {
    const size = 5;
    let bingo = false;

    // Rows
    for (let i = 0; i < size; i++) {
      if (currentMarked.slice(i * size, (i + 1) * size).every(m => m)) bingo = true;
    }

    // Columns
    for (let i = 0; i < size; i++) {
      if ([0,1,2,3,4].every(j => currentMarked[i + j * size])) bingo = true;
    }

    // Diagonals
    if ([0, 6, 12, 18, 24].every(i => currentMarked[i])) bingo = true;
    if ([4, 8, 12, 16, 20].every(i => currentMarked[i])) bingo = true;

    setHasBingo(bingo);
  };

  return (
    <div className="mt-6">
      <div className="flex justify-between items-center mb-4 bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold">Jogador: {playerName}</h2>
        <div className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded">Sala: {room.roomCode}</div>
      </div>

      <div className="grid grid-cols-5 gap-2 mb-6">
        {card.map((word, idx) => (
          <button
            key={idx}
            onClick={() => toggleMark(idx)}
            className={`h-24 p-2 text-xs font-medium rounded border-2 transition-all flex items-center justify-center text-center
              ${marked[idx]
                ? 'bg-blue-500 text-white border-blue-700 shadow-inner'
                : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'}`}
          >
            {word}
          </button>
        ))}
      </div>

      <button
        onClick={onBingo}
        disabled={!hasBingo}
        className={`w-full py-4 rounded-xl font-black text-2xl shadow-lg transition-all
          ${hasBingo
            ? 'bg-red-600 text-white hover:bg-red-700 scale-105 animate-bounce'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
      >
        BINGO!
      </button>
    </div>
  );
}
