import { Service } from '@angular/core';
import { GoogleGenAI } from '@google/genai';
import { environment } from '../../environments/environment.development';
import { ChatMessage } from '../interfaces/chat-message.interface';

@Service()
export class GeminiService {
  private ai = new GoogleGenAI({ apiKey: environment.geminiApiKey });

  async *stream(
    history: ChatMessage[],
    shouldStop: () => boolean = () => false,
  ): AsyncGenerator<string> {
    const response = await this.ai.models.generateContentStream({
      model: 'gemini-3.5-flash-lite',
      contents: history.map((m: ChatMessage) => ({
        role: m.role,
        parts: [{ text: m.content }],
        // todo
        // config: {
        //   systemInstruction: ''
        // }
      })),
    });

    for await (const chunk of response) {
      if (shouldStop()) return;
      const text = chunk.text;
      if (text) yield text;
    }
  }
}
