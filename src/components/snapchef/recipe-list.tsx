import type { Recipe } from '@/types';
import RecipeCard from './recipe-card';
import { Utensils } from 'lucide-react';

interface RecipeListProps {
  recipes: Recipe[];
  onUpdateRating: (recipeId: string, rating: number) => void;
}

export default function RecipeList({ recipes, onUpdateRating }: RecipeListProps) {
  if (recipes.length === 0) {
    return (
      <div className="text-center py-16 px-6 rounded-lg bg-muted/50 border border-dashed">
        <Utensils className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-xl font-medium text-foreground font-headline">No recipes yet!</h3>
        <p className="mt-2 text-md text-muted-foreground">
          Upload a photo of your food to get started.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline mb-8">
        Your Generated Recipes
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} onUpdateRating={onUpdateRating} />
        ))}
      </div>
    </div>
  );
}
