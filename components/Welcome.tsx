
import React from 'react';

const Welcome: React.FC = () => {
    const exampleFeatures = [
        {
            icon: '📝',
            title: 'Análisis de Requisitos',
            description: 'Interpreta tu idea y la desglosa en componentes técnicos.',
        },
        {
            icon: '🚀',
            title: 'Generación de Prompts',
            description: 'Crea prompts optimizados para que Gemini construya tu app.',
        },
        {
            icon: '✅',
            title: 'Especificaciones Completas',
            description: 'Define historias de usuario, APIs, esquemas de datos y más.',
        },
        {
            icon: '🤔',
            title: 'Clarificación Inteligente',
            description: 'Genera preguntas para refinar los detalles de tu proyecto.',
        },
    ];

    return (
        <div className="text-center p-6 bg-gray-800/40 border border-gray-700 rounded-lg animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-100 mb-4">Bienvenido al Asistente de Desarrollo con IA</h2>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                Escribe la descripción de la aplicación que tienes en mente. Esta herramienta analizará tu solicitud y la convertirá en una especificación técnica detallada, incluyendo un prompt listo para que Gemini comience a programar.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                {exampleFeatures.map((feature) => (
                    <div key={feature.title} className="bg-gray-800 p-4 rounded-lg flex items-start space-x-3">
                        <div className="text-2xl">{feature.icon}</div>
                        <div>
                            <h3 className="font-semibold text-gray-200">{feature.title}</h3>
                            <p className="text-sm text-gray-400">{feature.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Welcome;
