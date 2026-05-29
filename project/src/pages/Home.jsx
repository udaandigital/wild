import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { productService } from '../api/productService.js';
import Slider from '../components/Slider.jsx';
import Hero from "../components/Hero"; 
import { APP_CONFIG } from '../config.js';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await productService.getAllProducts();
        const featured = response.data.products.filter(product => product.featured);
        setFeaturedProducts(featured);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <div>
      {/* ✅ Slider Section (replaces Hero) */}
      <Slider />
       {/* ✅ Hero Section */}
      <Hero />

      {/* Featured Products Section */}
      <section className="bg-neutral-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 font-heading text-3xl font-bold uppercase text-neutral-900 sm:text-4xl">
              Featured Products
            </h2>
            <p className="font-body text-lg text-neutral-600 max-w-2xl mx-auto">
              Discover our most popular supplements, trusted by thousands of fitness enthusiasts worldwide.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center rounded-sm bg-secondary px-8 py-3 font-body font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-4 font-heading text-3xl font-bold uppercase text-neutral-900 sm:text-4xl">
              Why Choose {APP_CONFIG.BRAND_NAME}?
            </h2>
            <p className="mb-6 text-lg text-neutral-600">
              Learn more about our mission, vision, and what drives {APP_CONFIG.BRAND_NAME}.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center rounded-sm bg-secondary px-6 py-3 text-white transition-colors hover:bg-neutral-800"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
