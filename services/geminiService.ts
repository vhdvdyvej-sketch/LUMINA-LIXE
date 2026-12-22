import { supabase } from './supabase';
import type { Product } from '../types';

async function invoke(body: Record<string, unknown>): Promise<string> {
  if (!supabase) throw new Error('Supabase unavailable');
  const { data, error } = await supabase.functions.invoke('gemini', { body });
  if (error || !data?.result) throw new Error('AI request failed');
  return data.result;
}

export const getShoppingAssistantResponse = (query: string, products: Product[]) =>
  invoke({ action: 'chat', query, products: products.map(({ name, category, price, description }) =>
    ({ name, category, price, description })) });

export const generateProductDescription = (name: string, category: string) =>
  invoke({ action: 'describe', name, category });

export const editProductImage = (image: string, prompt: string) =>
  invoke({ action: 'edit', image, prompt });
