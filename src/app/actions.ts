'use server';

import { analyzeImage } from '@/ai/flows/analyze-image';
import { generateRecipe } from '@/ai/flows/generate-recipe';

export async function analyzeImageAction(photoDataUri: string) {
  try {
    const result = await analyzeImage({ photoDataUri });
    return result;
  } catch (error) {
    console.error('Error in analyzeImageAction:', error);
    throw new Error('Failed to analyze image.');
  }
}

export async function generateRecipesAction(ingredients: string[], foodType: string) {
  try {
    const result = await generateRecipe({
      ingredients: ingredients.join(', '),
      dishType: foodType,
    });
    return result;
  } catch (error) {
    console.error('Error in generateRecipesAction:', error);
    throw new Error('Failed to generate recipes.');
  }
}
