
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-8">
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300 mb-2">
        Generador de Prompts para Gemini
      </h1>
      <p className="text-lg text-gray-400">
        Transforma tus ideas en especificaciones técnicas listas para el desarrollo con IA.
      </p>
    </header>
  );
};

export default Header;
