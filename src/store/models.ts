import type { Model } from '../types';

// models need to support tool calling
export const models: Record<string, Model> = {
  ANTHROPIC_CLAUDE_HAIKU_4_5: {
    modelId: 'anthropic/claude-haiku-4.5',
    name: 'Claude Haiku 4.5',
  },
  ANTHROPIC_CLAUDE_SONNET_4_5: {
    modelId: 'anthropic/claude-sonnet-4.5',
    name: 'Claude Sonnet 4.5',
  },
  DEEPSEEK_DEEPSEEK_CHAT_V3_0324: {
    modelId: 'deepseek/deepseek-chat-v3-0324',
    name: 'DeepSeek Chat V3 0324',
  },
  GOOGLE_GEMINI_2_5_FLASH: {
    modelId: 'google/gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
  },
  GOOGLE_GEMINI_2_5_FLASH_LITE: {
    modelId: 'google/gemini-2.5-flash-lite',
    name: 'Gemini 2.5 Flash Lite',
  },
  GOOGLE_GEMINI_2_5_PRO: {
    modelId: 'google/gemini-2.5-pro',
    name: 'Gemini 2.5 Pro',
  },
  X_AI_GROK_4_FAST: {
    modelId: 'x-ai/grok-code-fast-1',
    name: 'Grok 4 Fast 1',
  },
  Z_AI_GLM_4_6: {
    modelId: 'z-ai/glm-4.6',
    name: 'GLM 4.6',
    // this is disabled because it tool calling causes errors
    disabled: true,
  },
};
