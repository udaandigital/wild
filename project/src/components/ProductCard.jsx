import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { API_CONFIG } from '../config.js';

const ProductCard = ({ product, className = '' }) => {
  return (
    <div className={`group flex h-full flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${className}`}>
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image_url ? `${API_CONFIG.BASE_URL}${product.image_url}` : '/placeholder.png'}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.featured && (
          <div className="absolute top-3 left-3 rounded-sm bg-secondary px-2 py-1 font-body text-xs font-semibold uppercase tracking-wide text-white">
            Featured
          </div>
        )}
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2">
          <span className="inline-block rounded-sm bg-neutral-100 px-3 py-1 font-body text-sm uppercase tracking-wide text-neutral-700">
            {product.category}
          </span>
        </div>

        <h3 className="mb-2 font-heading text-xl font-semibold text-neutral-900 transition-colors group-hover:text-neutral-700">
          {product.name}
        </h3>

        <p className="mb-4 line-clamp-2 font-body text-sm text-neutral-600">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mb-4 flex items-center">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="w-4 h-4 text-yellow-400 fill-current"
              />
            ))}
          </div>
          <span className="font-body text-sm text-neutral-500 ml-2">(47)</span>
        </div>

        {/* Price & Action */}
        <div className="mt-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-heading text-2xl font-bold text-neutral-900">
              ₹{product.price}
            </span>
          </div>
          <Link
            to={`/products/${product.id}`}
            className="inline-flex items-center rounded-sm bg-secondary px-4 py-2 font-body font-medium text-white transition-colors hover:bg-neutral-800 group/btn"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
