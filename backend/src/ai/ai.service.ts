import { Injectable } from '@nestjs/common';
import { createOpenAI } from '@ai-sdk/openai';

@Injectable()
export class AiService {
  private openai: ReturnType<typeof createOpenAI>;

  constructor() {
    this.openai = createOpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: process.env.OPENROUTER_API_KEY || '',
    });
  }

  getModel(model?: string) {
    return this.openai(
      model || process.env.OPENROUTER_MODEL || 'nousresearch/hermes-3-llama-3.1-405b:free',
    );
  }
}
