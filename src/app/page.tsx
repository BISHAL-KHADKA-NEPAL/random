'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { Recipe } from '@/types';
import { analyzeImageAction, generateRecipesAction } from './actions';
import Header from '@/components/layout/header';
import ImageUploader from '@/components/snapchef/image-uploader';
import RecipeList from '@/components/snapchef/recipe-list';
import { Skeleton } from '@/components/ui/skeleton';

type AppState = 'idle' | 'analyzing' | 'generating' | 'error';

export default function Home() {
  const [recipes, setRecipes] = useLocalStorage<Recipe[]>('snapchef-recipes', []);
  const [state, setState] = useState<AppState>('idle');
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const isLoading = state === 'analyzing' || state === 'generating';

  useEffect(() => {
    if (state === 'error' && error) {
      toast({
        variant: 'destructive',
        title: 'An Error Occurred',
        description: error,
      });
      setState('idle');
    }
  }, [state, error, toast]);

  const handleImageUpload = async (photoDataUri: string) => {
    setState('analyzing');
    setError(null);
    try {
      const analysis = await analyzeImageAction(photoDataUri);
      if (!analysis || !analysis.ingredients || analysis.ingredients.length === 0) {
        throw new Error('Could not identify any ingredients. Please try another photo or a clearer image.');
      }
      setState('generating');
      const recipeOutput = await generateRecipesAction(analysis.ingredients, analysis.foodType);

      const newRecipes: Recipe[] = recipeOutput.recipes.map((r) => ({
        ...r,
        id: self.crypto.randomUUID(),
        rating: 0,
      }));

      setRecipes((prevRecipes) => [...newRecipes, ...prevRecipes]);
      setState('idle');
    } catch (e: any) {
      setError(e.message || 'An unknown error occurred while processing the image.');
      setState('error');
    }
  };
  
  const handleUpdateRating = (recipeId: string, newRating: number) => {
    setRecipes(currentRecipes => 
      currentRecipes.map(r => r.id === recipeId ? { ...r, rating: newRating } : r)
    );
  };

  const LoadingSkeletons = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex flex-col space-y-3">
          <Skeleton className="h-[200px] w-full rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
                Turn Your Meals into Masterpieces
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Snap a photo of your dish, and let our AI chef whip up a recipe for you in seconds.
            </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <ImageUploader onUpload={handleImageUpload} isLoading={isLoading} loadingState={state} />
        </div>
        
        <div className="mt-12">
          {isLoading && <LoadingSkeletons />}
          {!isLoading && <RecipeList recipes={recipes} onUpdateRating={handleUpdateRating} />}
        </div>
      </main>
      <footer className="py-6 text-center text-muted-foreground">
        <p>Built with ❤️ for food lovers.</p>
      </footer>
    </div>
  );
}
