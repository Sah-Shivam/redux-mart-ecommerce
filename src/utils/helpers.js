export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price);
};

export const truncateText = (text, maxLength = 60) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};

export const getDiscountedPrice = (price, discountPercentage) => {
  if (!discountPercentage) return price;
  const discount = price * (discountPercentage / 100);
  return Number((price - discount).toFixed(2));
};

export const renderStars = (rating) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.25 && rating % 1 <= 0.75;
  const extraFull = rating % 1 > 0.75 ? 1 : 0;
  
  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars + extraFull) {
      stars.push('full');
    } else if (i === fullStars + 1 && hasHalfStar) {
      stars.push('half');
    } else {
      stars.push('empty');
    }
  }
  return stars;
};
