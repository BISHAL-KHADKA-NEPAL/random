'use server';

/**
 * @fileOverview Generates recipe suggestions based on identified ingredients and dish type.
 *
 * - generateRecipe - A function that generates recipe suggestions.
 * - GenerateRecipeInput - The input type for the generateRecipe function.
 * - GenerateRecipeOutput - The return type for the generateRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipeInputSchema = z.object({
  ingredients: z
    .string()
    .describe('A comma-separated list of identified ingredients.'),
  dishType: z.string().describe('The type of dish to generate recipes for.'),
});
export type GenerateRecipeInput = z.infer<typeof GenerateRecipeInputSchema>;

const GenerateRecipeOutputSchema = z.object({
  recipes: z.array(
    z.object({
      name: z.string().describe('The name of the recipe.'),
      ingredients: z.string().describe('The ingredients required for the recipe.'),
      steps: z.string().describe('The steps to prepare the recipe.'),
    })
  ).describe('An array of recipe suggestions.'),
});
export type GenerateRecipeOutput = z.infer<typeof GenerateRecipeOutputSchema>;

export async function generateRecipe(input: GenerateRecipeInput): Promise<GenerateRecipeOutput> {
  return generateRecipeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipePrompt',
  input: {schema: GenerateRecipeInputSchema},
  output: {schema: GenerateRecipeOutputSchema},
  prompt: `You are a recipe generation expert. Given a list of ingredients and a desired dish type, you will generate a list of recipe suggestions.

Ingredients: {{{ingredients}}}
Dish Type: {{{dishType}}}

Generate at least 3 recipe suggestions. Each recipe suggestion should include the recipe name, a comma separated list of ingredients, and a numbered list of steps.

Make sure that each of the recipes only uses the ingredients provided. Do not suggest additional ingredients.

Example Output:
{
  "recipes": [
    {
      "name": "Mushroom Fried Rice",
      "ingredients": "rice, mushroom, soy sauce, garlic, onion",
      "steps": "1. Saute garlic and onion. 2. Add mushrooms and cook until tender. 3. Add rice and soy sauce. 4. Stir fry until heated through."
    },
     {
      "name": "Mushroom Fried Rice",
      "ingredients": "rice, mushroom, soy sauce, garlic, onion",
      "steps": "1. Saute garlic and onion. 2. Add mushrooms and cook until tender. 3. Add rice and soy sauce. 4. Stir fry until heated through."
    },
     {
      "name": "Mushroom Fried Rice",
      "ingredients": "rice, mushroom, soy sauce, garlic, onion",
      "steps": "1. Saute garlic and onion. 2. Add mushrooms and cook until tender. 3. Add rice and soy sauce. 4. Stir fry until heated through."
    }
  ]
}`,
});

const generateRecipeFlow = ai.defineFlow(
  {
    name: 'generateRecipeFlow',
    inputSchema: GenerateRecipeInputSchema,
    outputSchema: GenerateRecipeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
