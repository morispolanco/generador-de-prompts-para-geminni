
import React from 'react';
import type { AppSpecification } from '../types';
import CodeBlock from './CodeBlock';
import SectionCard from './SectionCard';

interface ResultDisplayProps {
  spec: AppSpecification;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ spec }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <SectionCard title="🎯 Intención del Usuario">
        <p className="text-gray-300">{spec.intent}</p>
      </SectionCard>

      <div className="grid md:grid-cols-2 gap-6">
        <SectionCard title="🚀 Prompt Mínimo (Respuesta Rápida)">
          <CodeBlock code={spec.gemini_prompt_min} />
        </SectionCard>
        <SectionCard title="📜 Prompt Extendido (Detallado)">
          <CodeBlock code={spec.gemini_prompt_ext} />
        </SectionCard>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <SectionCard title="✨ Features Principales">
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            {spec.features.map((feature, index) => <li key={index}>{feature}</li>)}
          </ul>
        </SectionCard>
        
        <SectionCard title="✅ Criterios de Aceptación">
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            {spec.acceptance_criteria.map((criteria, index) => <li key={index}>{criteria}</li>)}
          </ul>
        </SectionCard>
      </div>

      <SectionCard title="📝 Historia de Usuario de Ejemplo">
        <p className="italic text-gray-300">"{spec.sample_user_story}"</p>
      </SectionCard>
      
      <SectionCard title="💡 Preguntas de Seguimiento">
         <p className="text-sm text-gray-400 mb-3">Utiliza estas preguntas para refinar aún más los requisitos con el usuario:</p>
        <ul className="list-decimal list-inside space-y-2 text-gray-300">
          {spec.follow_up_questions.map((q, index) => <li key={index}>{q}</li>)}
        </ul>
      </SectionCard>

      <SectionCard title="💻 Notas para el Desarrollador">
        <p className="text-gray-300 whitespace-pre-wrap">{spec.developer_notes}</p>
      </SectionCard>

      <SectionCard title="🗃️ Esquema de Datos (JSON)">
         <CodeBlock code={JSON.stringify(JSON.parse(spec.data_schema.objetos), null, 2)} language="json" />
      </SectionCard>

      <SectionCard title="⚙️ Parámetros de Gemini Sugeridos">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-2 bg-gray-700 rounded-md">
                <div className="text-sm text-gray-400">Modelo</div>
                <div className="font-mono text-teal-300">{spec.gemini_parameters.model}</div>
            </div>
            <div className="p-2 bg-gray-700 rounded-md">
                <div className="text-sm text-gray-400">Temperatura</div>
                <div className="font-mono text-teal-300">{spec.gemini_parameters.temperature}</div>
            </div>
            <div className="p-2 bg-gray-700 rounded-md">
                <div className="text-sm text-gray-400">Max Tokens</div>
                <div className="font-mono text-teal-300">{spec.gemini_parameters.max_tokens}</div>
            </div>
             <div className="p-2 bg-gray-700 rounded-md">
                <div className="text-sm text-gray-400">Top P</div>
                <div className="font-mono text-teal-300">{spec.gemini_parameters.top_p}</div>
            </div>
        </div>
      </SectionCard>
      
      <SectionCard title="🧪 Casos de Prueba">
          <ul className="space-y-2 text-gray-300 font-mono text-sm">
            {spec.test_cases.map((testCase, index) => <li key={index} className="p-2 bg-gray-800 rounded">{testCase}</li>)}
          </ul>
      </SectionCard>
      
    </div>
  );
};

export default ResultDisplay;
