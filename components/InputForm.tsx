
import React from 'react';

interface InputFormProps {
  userInput: string;
  setUserInput: (value: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ userInput, setUserInput, handleSubmit, isLoading }) => {
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label htmlFor="userInput" className="block text-lg font-medium text-gray-300">
        Describe la aplicación que quieres construir:
      </label>
      <textarea
        id="userInput"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        placeholder="Ej: Necesito una app web para mi cafetería que permita a los clientes ver el menú, hacer pedidos online y acumular puntos de lealtad. Debe integrarse con Stripe para pagos."
        className="w-full h-40 p-4 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-y"
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={isLoading || !userInput.trim()}
        className="w-full flex justify-center items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-blue-500/20"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analizando...
          </>
        ) : (
          'Generar Especificación'
        )}
      </button>
    </form>
  );
};

export default InputForm;
