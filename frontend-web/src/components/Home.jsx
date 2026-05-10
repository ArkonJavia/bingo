import React, { useState } from 'react';

export default function Home({ onCreate, onJoin }) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [words, setWords] = useState('React,Vue,Angular,Node,Docker,Git,JS,HTML,CSS,Tailwind,NextJS,Vite,Redux,SQL,NoSQL,API,Cloud,DevOps,Agile,Scrum,TDD,CI/CD,Linux,VIM,Python');

  return (
    <div className="bg-white p-8 rounded shadow-md mt-10">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">Bingo Multiplayer</h1>

      <div className="mb-6">
        <label className="block text-gray-700 mb-2">Seu Nome</label>
        <input
          type="text"
          className="w-full border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Jules"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="border-r pr-4">
          <h2 className="text-xl font-semibold mb-4">Criar Sala</h2>
          <label className="block text-sm text-gray-600 mb-1">Palavras (separadas por vírgula - min 25)</label>
          <textarea
            className="w-full border p-2 text-xs h-32 rounded mb-4"
            value={words}
            onChange={(e) => setWords(e.target.value)}
          />
          <button
            onClick={() => onCreate(name, words.split(',').map(w => w.trim()))}
            disabled={!name || words.split(',').length < 25}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:bg-gray-300"
          >
            Criar Sala
          </button>
        </div>

        <div className="pl-4">
          <h2 className="text-xl font-semibold mb-4">Entrar na Sala</h2>
          <label className="block text-sm text-gray-600 mb-1">Código da Sala</label>
          <input
            type="text"
            className="w-full border p-2 rounded mb-4 uppercase"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
          />
          <button
            onClick={() => onJoin(name, code)}
            disabled={!name || !code}
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 disabled:bg-gray-300"
          >
            Entrar
          </button>
        </div>
      </div>
    </div>
  );
}
