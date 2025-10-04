import React from 'react';
import Stars from './components/Stars';
import './styles/stars.css';

function App() {
  return (
    <div className="relative min-h-screen text-white">
      <Stars />
      <div className="relative z-10 flex flex-col items-center justify-center h-screen">
        <h1 className="text-4xl font-bold">Bienvenido al Espacio</h1>
        <p className="mt-2 text-gray-300">Irregularity ✨</p>
      </div>
    </div>
  );
}

export default App;
