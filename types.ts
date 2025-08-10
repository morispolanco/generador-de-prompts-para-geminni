
export interface AppSpecification {
  user_input_example: string;
  gemini_prompt_min: string;
  gemini_prompt_ext: string;
  intent: string;
  features: string[];
  platforms: string[];
  data_schema: {
    objetos: string;
  };
  required_APIs: string[];
  nonfunctional: {
    seguridad: string;
    latencia: string;
    escalabilidad: string;
  };
  privacy_and_compliance: string;
  sample_user_story: string;
  acceptance_criteria: string[];
  test_cases: string[];
  gemini_parameters: {
    model: string;
    temperature: number;
    max_tokens: number;
    top_p: number;
  };
  follow_up_questions: string[];
  ui_wireframe_notes: string;
  developer_notes: string;
  example_response: string;
}
