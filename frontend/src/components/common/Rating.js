import React from 'react';

// Shows 0–5 stars (rounded to the nearest whole star)
const Rating = ({ value = 0, text }) => (
  <div className="rating" aria-label={`Rated ${value.toFixed(1)} out of 5`}>
    {[1, 2, 3, 4, 5].map((star) => (
      <span key={star}>{value >= star - 0.5 ? '★' : '☆'}</span>
    ))}
    {text && <span className="rating-text">{text}</span>}
  </div>
);

export default Rating;
