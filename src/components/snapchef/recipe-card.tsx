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

  return (
    <Card className="flex flex-col h-full shadow-md hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{recipe.name}</CardTitle>
        <CardDescription>A delightful recipe suggestion for you.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="ingredients">
            <AccordionTrigger>Ingredients</AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-wrap gap-2">
                {ingredientsList.map((ingredient, index) => (
                  <Badge key={index} variant="secondary" className="text-sm">
                    {ingredient}
                  </Badge>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="steps">
            <AccordionTrigger>Instructions</AccordionTrigger>
            <AccordionContent>
              <ol className="list-decimal list-inside space-y-2">
                {stepsList.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
      <Separator className="my-4"/>
      <CardFooter>
        <div className="w-full flex justify-between items-center">
            <p className="text-sm text-muted-foreground">Rate this recipe:</p>
            <Rating
                initialRating={recipe.rating}
                onRatingChange={(newRating) => onUpdateRating(recipe.id, newRating)}
            />
        </div>
      </CardFooter>
    </Card>
  );
}
