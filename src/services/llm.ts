import { createOpenAI } from '@ai-sdk/openai';
import { generateObject } from 'ai';
import { z } from 'zod';

const questionSchema = z.object({
  id: z.string().describe('Unique identifier for the question'),
  text: z.string().describe('The question text'),
  type: z
    .enum(['text', 'number', 'single-choice', 'multi-choice'])
    .describe('The type of question'),
  options: z.array(z.string()).optional().describe('Options for choice-based questions'),
  required: z.boolean().default(true).describe('Whether this question is required'),
});

const questionnaireSchema = z.object({
  title: z.string().optional().describe('Title of the questionnaire'),
  description: z.string().optional().describe('Description of the questionnaire'),
  questions: z.array(questionSchema).describe('Array of questions'),
});

export type Questionnaire = z.infer<typeof questionnaireSchema>;
export type Question = z.infer<typeof questionSchema>;

export async function generate(text: string): Promise<Questionnaire> {
  const openai = createOpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: import.meta.env.VITE_OPENROUTER_KEY,
  });

  const { object } = await generateObject({
    model: openai('openai/gpt-5-mini'),
    schema: questionnaireSchema,
    prompt: `Analyze the following text and extract any questions or clarifications needed. Generate a structured questionnaire based on the content. For each question, determine the most appropriate type (text for open-ended, number for numeric input, single-choice for options, multi-choice for multiple selections).

Text to analyze:
${text}

Generate a questionnaire that captures the key questions and clarifications from this text.`,
  });

  console.log('Questionnaire:', object);

  return object;
}
