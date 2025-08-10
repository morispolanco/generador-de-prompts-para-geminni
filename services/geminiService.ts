
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("Missing API_KEY environment variable");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    user_input_example: { type: Type.STRING, description: "El texto original del usuario." },
    gemini_prompt_min: { type: Type.STRING, description: "Prompt compacto y listo para usar (máx 200 palabras)." },
    gemini_prompt_ext: { type: Type.STRING, description: "Prompt extendido y detallado para Gemini." },
    intent: { type: Type.STRING, description: "Una frase corta que capture la intención del usuario." },
    features: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Lista de features funcionales prioritizadas." },
    platforms: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Plataformas objetivo: web, mobile, API, etc." },
    data_schema: {
      type: Type.OBJECT,
      properties: {
        objetos: { type: Type.STRING, description: "Un esquema JSON de los datos que la app necesitaría, como un string." }
      },
      required: ['objetos']
    },
    required_APIs: { type: Type.ARRAY, items: { type: Type.STRING }, description: "APIs externas necesarias." },
    nonfunctional: {
      type: Type.OBJECT,
      properties: {
        seguridad: { type: Type.STRING, description: "Requisitos de seguridad." },
        latencia: { type: Type.STRING, description: "SLAs de latencia." },
        escalabilidad: { type: Type.STRING, description: "Requisitos de escalabilidad." }
      },
      required: ['seguridad', 'latencia', 'escalabilidad']
    },
    privacy_and_compliance: { type: Type.STRING, description: "Cómo manejar datos sensibles y PII." },
    sample_user_story: { type: Type.STRING, description: "Historia de usuario concisa en formato 'Como [rol], quiero [objetivo] para [beneficio]'." },
    acceptance_criteria: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Criterios de aceptación medibles." },
    test_cases: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Casos de prueba concretos con entrada y salida esperada." },
    gemini_parameters: {
      type: Type.OBJECT,
      properties: {
        model: { type: Type.STRING, description: "Nombre del modelo de Gemini sugerido." },
        temperature: { type: Type.NUMBER, description: "Valor de temperatura (0.0-1.0)." },
        max_tokens: { type: Type.INTEGER, description: "Número máximo de tokens de salida." },
        top_p: { type: Type.NUMBER, description: "Valor de top_p." }
      },
      required: ['model', 'temperature', 'max_tokens', 'top_p']
    },
    follow_up_questions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Preguntas para aclarar la solicitud del usuario." },
    ui_wireframe_notes: { type: Type.STRING, description: "Breve descripción de la UI/UX necesaria." },
    developer_notes: { type: Type.STRING, description: "Consideraciones de implementación y stack sugerido." },
    example_response: { type: Type.STRING, description: "Ejemplo de output que Gemini debería devolver si se usa el prompt." }
  },
  required: [
    'user_input_example', 'gemini_prompt_min', 'gemini_prompt_ext', 'intent', 'features', 'platforms',
    'data_schema', 'required_APIs', 'nonfunctional', 'privacy_and_compliance', 'sample_user_story',
    'acceptance_criteria', 'test_cases', 'gemini_parameters', 'follow_up_questions',
    'ui_wireframe_notes', 'developer_notes', 'example_response'
  ]
};

export const generateAppSpecification = async (description: string): Promise<string> => {
  const systemInstruction = `Eres un experto desarrollador de software y product manager de clase mundial. Tu tarea es analizar la descripción de una aplicación proporcionada por un usuario y generar una especificación técnica completa y detallada en formato JSON. Debes adherirte estrictamente al esquema JSON proporcionado. Sé preciso, técnico y exhaustivo. Rellena todos los campos del JSON con información relevante y útil basada en la solicitud del usuario. Toda tu respuesta debe estar en español.`;

  const contents = `Descripción del usuario: "${description}". Por favor, genera la especificación técnica completa en formato JSON siguiendo el schema definido.`;

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: contents,
    config: {
      systemInstruction: systemInstruction,
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      temperature: 0.2,
    },
  });
  
  return response.text;
};
