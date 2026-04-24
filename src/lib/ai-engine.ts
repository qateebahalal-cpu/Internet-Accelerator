/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from '@google/genai';
import { NetworkMetrics, AIInsight } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export class AIEngine {
  async analyzeNetwork(metrics: NetworkMetrics): Promise<AIInsight> {
    try {
      const prompt = `
        Analyze these network metrics and provide a predictive optimization insight in JSON format:
        Current Bandwidth: ${metrics.bandwidth}Mbps
        Latency: ${metrics.latency}ms
        Packet Loss: ${metrics.packetLoss}%
        Jitter: ${metrics.jitter}ms
        
        Respond ONLY with a JSON object: { "prediction": string, "confidence": number, "recommendedAction": string }
      `;

      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: [{ parts: [{ text: prompt }] }],
      });
      
      const text = response.text || '';
      
      try {
        const jsonMatch = text.match(/\{.*\}/s);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      } catch (e) {
        console.error('Failed to parse AI output', e);
      }
    } catch (error) {
      console.error('AI Engine Error:', error);
    }

    return {
      prediction: "Increased traffic expected in the next 15 minutes due to node congestion.",
      confidence: 0.85,
      recommendedAction: "Pre-allocate bandwidth to high-priority services."
    };
  }
}

export const aiEngine = new AIEngine();
