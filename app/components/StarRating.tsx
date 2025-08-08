'use client';

import { StarIcon as SolidStar } from '@heroicons/react/24/solid';
import { StarIcon as OutlineStar } from '@heroicons/react/24/outline';

export default function StarRating({
  rating,
  setRating,
}: {
  rating: number;
  setRating: (val: number) => void;
}) {
  return (
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((value) => (
        <button key={value} onClick={() => setRating(value)} type="button">
          {value <= rating ? (
            <SolidStar className="w-6 h-6 text-yellow-400" />
          ) : (
            <OutlineStar className="w-6 h-6 text-yellow-400" />
          )}
        </button>
      ))}
    </div>
  );
}
