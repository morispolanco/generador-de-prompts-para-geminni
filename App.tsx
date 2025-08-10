
import React, { useState, useCallback } from 'react';
import type { AppSpecification } from './types';
import { generateAppSpecification } from './services/geminiService';
import Header from './components/Header';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import Welcome from './components/Welcome';

function App() {
  const [userInput, setUserInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AppSpecification | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const jsonString = await generateAppSpecification(userInput);
      // Clean potential markdown code block fences
      const cleanedJsonString = jsonString.replace(/^```json\s*|```$/g, '').trim();
      const parsedResult: AppSpecification = JSON.parse(cleanedJsonString);
      setResult(parsedResult);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? `Error al procesar la solicitud: ${err.message}` : 'Ocurrió un error inesperado. Por favor, revisa la consola.');
    } finally {
      setIsLoading(false);
    }
  }, [userInput, isLoading]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header />
        <main>
          <InputForm
            userInput={userInput}
            setUserInput={setUserInput}
            handleSubmit={handleSubmit}
            isLoading={isLoading}
          />
          <div className="mt-8">
            {isLoading && <LoadingSpinner />}
            {error && <ErrorMessage message={error} />}
            {result ? <ResultDisplay spec={result} /> : !isLoading && !error && <Welcome />}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
