import React from 'react';
import Header from '../components/layout/Header';
import ProductCard from '../components/product/ProductCard';
import { Button, Card } from '../components/ui';
import { mockProducts } from '../utils/mockData';

const HomePage = () => {
  const featuredProducts = mockProducts.slice(0, 3);

  const handleViewDetails = (product) => {
    console.log('View product details:', product);
    // Navigate to product details page
  };

  return (
    <div className="min-h-screen beauty-gradient-soft">
      <Header />

      {/* Hero Section */}
      <section className="beauty-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Your Natural Glow
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-pink-100">
              Premium beauty products for every skin tone and style
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="bg-white text-pink-600 hover:bg-pink-50">
                Shop Beauty
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-pink-600">
                Beauty Tips
              </Button>
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white bg-opacity-10 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-white bg-opacity-5 rounded-full"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-white bg-opacity-10 rounded-full"></div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose GlowUp Beauty?
            </h2>
            <p className="text-lg text-gray-600">
              Your trusted partner in discovering and enhancing your natural beauty
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card hover padding="lg" className="text-center">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-600">
                Carefully curated beauty products from trusted brands worldwide.
              </p>
            </Card>

            <Card hover padding="lg" className="text-center">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-2">Shade Matching</h3>
              <p className="text-gray-600">
                Find your perfect match with our advanced shade matching technology.
              </p>
            </Card>

            <Card hover padding="lg" className="text-center">
              <div className="text-4xl mb-4">💄</div>
              <h3 className="text-xl font-semibold mb-2">Beauty Expertise</h3>
              <p className="text-gray-600">
                Get personalized recommendations from our beauty experts.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Beauty Bestsellers
            </h2>
            <p className="text-lg text-gray-600">
              Discover our most loved beauty essentials
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-pink-900 to-rose-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">GlowUp Beauty</h3>
            <p className="text-pink-200 mb-8">
              Your trusted beauty destination
            </p>
            <div className="flex justify-center space-x-6">
              <a href="#" className="text-pink-300 hover:text-white">About</a>
              <a href="#" className="text-pink-300 hover:text-white">Contact</a>
              <a href="#" className="text-pink-300 hover:text-white">Privacy</a>
              <a href="#" className="text-pink-300 hover:text-white">Terms</a>
            </div>
            <div className="mt-8 pt-8 border-t border-pink-800">
              <p className="text-pink-200 text-sm">
                © 2024 GlowUp Beauty. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
