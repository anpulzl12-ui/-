import { GoogleGenAI, Type } from "@google/genai";
import { OracleResponse } from "../types";

// Initialize the client. 
// Note: We are strictly following the guideline to use process.env.API_KEY directly in the constructor.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askGreenAppleOracle = async (userThought: string): Promise<OracleResponse> => {
  try {
    const modelId = 'gemini-2.5-flash';

    const prompt = `
      你是一个"青苹果"的灵魂。
      这本Zine的主题是《青苹果之味：我的26岁青涩观察报告》。
      隐喻如下：
      - SKIN (果皮): 外部经历，第一次尝试，表面的伤痕，与世界的接触。
      - SLICE (切片): 知识输入，爱好，书籍，电影，生活切片。
      - CORE (果核): 深层的情绪，自我接纳，赤裸的真相，内心的独白。
      
      用户输入了一个想法或片段： "${userThought}".
      
      请做以下三件事：
      1. 将其分类为 SKIN, SLICE, 或 CORE (请严格返回这三个英文大写单词之一)。
      2. 提供一句清脆、略带酸涩但富有洞察力的建议（中文，最多30字，语气像朋友也像导师）。
      3. 简要解释为什么它属于这个分类（中文）。
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, enum: ['SKIN', 'SLICE', 'CORE'] },
            advice: { type: Type.STRING },
            reasoning: { type: Type.STRING },
          },
          required: ['category', 'advice', 'reasoning']
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No response from Oracle");
    }

    return JSON.parse(jsonText) as OracleResponse;

  } catch (error) {
    console.error("Oracle failed:", error);
    return {
      category: 'SKIN',
      advice: "苹果此刻保持沉默。请稍后再试。",
      reasoning: "连接错误。"
    };
  }
};