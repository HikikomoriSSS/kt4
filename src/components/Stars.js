import React from 'react';

const Stars = ({ rating }) => {
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const decimalPart = rating % 1;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <span key={i} className="star full-star">
            <span className="star-shine">✨</span>
            ⭐
          </span>
        );
      } else if (i === fullStars + 1 && decimalPart > 0) {
        const width = `${decimalPart * 100}%`;
        stars.push(
          <span key={i} className="star partial-star">
            <span className="star-background">⭐</span>
            <span className="star-foreground" style={{ width }}>
              ⭐
            </span>
            <span className="star-shine">✨</span>
          </span>
        );
      } else {
        stars.push(
          <span key={i} className="star empty-star">
            ⭐
          </span>
        );
      }
    }
    
    return stars;
  };

  return (
    <div className="stars-container">
      <div className="stars-wrapper">
        {renderStars()}
      </div>
      <span className="rating-value">{rating.toFixed(1)}</span>
    </div>
  );
};

export default Stars;