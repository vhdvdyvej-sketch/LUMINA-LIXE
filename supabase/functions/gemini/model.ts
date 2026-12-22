
import { GoogleGenAI } from "npm:@google/genai@1.52.0";

const getAI = () => new GoogleGenAI({ apiKey: Deno.env.get("GEMINI_API_KEY") || '' });

export const getShoppingAssistantResponse = async (query: string, products: any[]) => {
  const ai = getAI();
  const productContext = products.map(p => `${p.name} ($${p.price}) in ${p.category}: ${p.description}`).join('\n');

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user asks: "${query}"

    Here are our current products:
    ${productContext}

    Please act as a helpful shopping assistant. Recommend products if they match the query. Be concise and professional.`,
  });

  return response.text;
};

export const generateProductDescription = async (productName: string, category: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Write a compelling, SEO-friendly e-commerce product description for a product named "${productName}" in the "${category}" category. Focus on benefits and quality. Keep it under 100 words.`,
  });
  return response.text;
};

export const editProductImage = async (base64Image: string, prompt: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/jpeg' } },
        { text: prompt }
      ]
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
