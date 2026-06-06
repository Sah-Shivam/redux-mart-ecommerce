import React from 'react';
import ProductCard from './ProductCard';
import Skeleton from '../common/Skeleton';
import EmptyState from '../common/EmptyState';
import { HiOutlineInbox } from 'react-icons/hi';

const ProductGrid = ({ products = [], isLoading = false, skeletonCount = 8 }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Skeleton type="card" count={skeletonCount} />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="w-full flex justify-center py-12">
        <EmptyState
          icon={HiOutlineInbox}
          title="No Products Found"
          message="We couldn't find any items matching your criteria. Try adjusting your filters or search terms."
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {products.map((product) => (
        <div key={product.id} className="animate-fadeIn">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
};

export default React.memo(ProductGrid);
