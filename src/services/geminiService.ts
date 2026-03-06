import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export interface GeminiPlanRequest {
  goal: string;
  level: string;
  days_per_week: number;
  session_minutes: number;
  available_equipment: string[];
  injuries?: string;
  exercises: { id: string; name: string; muscle_group: string }[];
}

export interface GeminiPlanResponse {
  plan_name: string;
  description: string;
  workouts: {
    name: string;
    day_of_week: number;
    exercises: {
      exercise_id: string;
      sets: number;
      reps: string;
      rest_seconds: number;
    }[];
  }[];
}

export const generatePlan = async (data: GeminiPlanRequest): Promise<GeminiPlanResponse> => {
  const { goal, level, days_per_week, session_minutes, available_equipment, injuries, exercises } = data;

  const prompt = `
Você é um personal trainer especializado. Crie um plano de treino semanal personalizado.

PERFIL DO USUÁRIO:
- Objetivo: ${goal}
- Nível: ${level}
- Dias por semana: ${days_per_week}
- Duração por sessão: ${session_minutes} minutos
- Equipamentos: ${available_equipment.join(', ')}
- Restrições: ${injuries || 'Nenhuma'}

EXERCÍCIOS DISPONÍVEIS (use APENAS estes IDs):
${JSON.stringify(exercises)}

Retorne SOMENTE JSON válido, sem markdown, sem texto extra:
{
  "plan_name": "string",
  "description": "string",
  "workouts": [{
    "name": "string",
    "day_of_week": number,
    "exercises": [{ "exercise_id": "string", "sets": number, "reps": "string", "rest_seconds": number }]
  }]
}
`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parsear com try/catch — remover \`\`\`json se vier com markdown
    const clean = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean) as GeminiPlanResponse;

    return parsed;
  } catch (error) {
    console.error('Erro ao chamar Gemini API:', error);
    throw new Error('Falha ao gerar plano de treino via AI.');
  }
};
