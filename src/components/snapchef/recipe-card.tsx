'use client';

import type { Recipe } from '@/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import Rating from './rating';
import { Badge } from '@/components/ui/badge';
import { Separator } from '../ui/separator';

interface RecipeCardProps {
  recipe: Recipe;
  onUpdateRating: (recipeId: string, rating: number) => void;
}

export default function RecipeCard({ recipe, onUpdateRating }: RecipeCardProps) {
  const ingredientsList = recipe.ingredients.split(',').map((item) => item.trim());
  const stepsList = recipe.steps.split(/\d+\.\s/).filter(s => s.trim() !== '');

  const placeholderImageUrl = `https://source.unsplash.com/random/600x400?food,${recipe.id}`;

  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-lg overflow-hidden">
      <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${placeholderImageUrl})` }} />
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{recipe.name}</CardTitle>
        <CardDescription>A delightful recipe suggestion for you.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="ingredients">
            <AccordionTrigger className="font-semibold">Ingredients</AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-wrap gap-2">
                {ingredientsList.map((ingredient, index) => (
                  <Badge key={index} variant="outline" className="text-sm font-medium">
                    {ingredient}
                  </Badge>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="steps">
            <AccordionTrigger className="font-semibold">Instructions</AccordionTrigger>
            <AccordionContent>
              <ol className="list-decimal list-inside space-y-3 text-muted-foreground">
                {stepsList.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
      <Separator className="my-0" />
      <CardFooter>
        <div className="w-full flex justify-between items-center pt-4">
          <p className="text-sm font-medium text-muted-foreground">Rate this recipe:</p>
          <Rating
            initialRating={recipe.rating}
            onRatingChange={(newRating) => onUpdateRating(recipe.id, newRating)}
          />
        </div>
      </CardFooter>
    </Card>
  );
}
