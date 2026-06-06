import React from 'react';
import { Link } from 'react-router-dom';

const categoryImages = {
  apparel: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop&q=80",
  accessories: "https://images.unsplash.com/photo-1523170335258-f5ed1185ba89?w=400&auto=format&fit=crop&q=80",
  electronics: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=80",
  furniture: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&auto=format&fit=crop&q=80",
  'home-living': "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&auto=format&fit=crop&q=80",
  beauty: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&auto=format&fit=crop&q=80",
  fragrances: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&auto=format&fit=crop&q=80",
  groceries: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&auto=format&fit=crop&q=80",
  'home-decoration': "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&auto=format&fit=crop&q=80",
  laptops: "https://images.unsplash.com/photo-1496181130204-7552cc14ac1a?w=400&auto=format&fit=crop&q=80",
  smartphones: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=80"
};

const CategoryCard = ({ category }) => {
  const imageUrl = categoryImages[category.slug] || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop&q=80";

  return (
    <Link
      to={`/products?category=${category.slug}`}
      className="group relative h-48 sm:h-56 rounded-2xl overflow-hidden shadow-sm hover-card-trigger block"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      {/* Dark tint overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10 group-hover:opacity-90 transition-opacity" />

      {/* Content */}
      <div className="absolute inset-0 p-5 flex flex-col justify-end">
        <h3 className="text-white text-lg font-bold font-display tracking-tight group-hover:translate-x-1 transition-transform">
          {category.name}
        </h3>
        <p className="text-xs text-blue-200 font-semibold mt-1 group-hover:translate-x-1 transition-transform delay-75">
          Explore Items &rarr;
        </p>
      </div>
    </Link>
  );
};

export default React.memo(CategoryCard);
