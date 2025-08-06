'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RatingProps {
  initialRating: number;
  onRatingChange: (rating: number) => void;
  starCount?: number;
}

export default function Rating({
  initialRating,
  onRatingChange,
  starCount = 5,
}: RatingProps) {
  const [rating, setRating] = useState(initialRating);
  const [hover, setHover] = useState<number | null>(null);

  const handleClick = (ratingValue: number) => {
    setRating(ratingValue);
    onRatingChange(ratingValue);
  };

  return (
    <div className="flex items-center space-x-1">
      {[...Array(starCount)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <button
            key={ratingValue}
            type="button"
            onClick={() => handleClick(ratingValue)}
            onMouseEnter={() => setHover(ratingValue)}
            onMouseLeave={() => setHover(null)}
            className="cursor-pointer transition-transform duration-150 ease-in-out hover:scale-125 focus:outline-none focus:scale-125"
            aria-label={`Rate ${ratingValue} out of ${starCount} stars`}
          >
            <Star
              className={cn(
                'h-6 w-6',
                ratingValue <= (hover || rating)
                  ? 'text-accent fill-accent'
                  : 'text-muted-foreground/50'
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
