
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-lg text-gray-400">Generando especificación... Esto puede tardar unos segundos.</p>
    </div>
  );
};

export default LoadingSpinner;
