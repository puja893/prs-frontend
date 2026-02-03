import React from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ rating }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={20}
          fill={star <= Math.round(rating) ? "#ffc107" : "none"}
          color={star <= Math.round(rating) ? "#ffc107" : "#e4e5e9"}
        />
      ))}
      <span style={{ marginLeft: '10px' }}>{rating} Stars</span>
    </div>
  );
};

export default StarRating;