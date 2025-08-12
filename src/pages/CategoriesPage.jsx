import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import { Card, Button, Badge, SearchBar } from '../components/ui';
import { mockCategories, mockProducts } from '../utils/mockData';
import { PRODUCT_CATEGORIES } from '../utils/constants';

const CategoriesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // Get product counts for each category
  const categoriesWithCounts = PRODUCT_CATEGORIES.map(category => {
    const productCount = mockProducts.filter(product => product.category === category.id).length;
    return {
      ...category,
      count: productCount
    };
  });

  // Filter categories based on search
  const filteredCategories = categoriesWithCounts.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCategoryClick = (categoryId) => {
    navigate(`/products?category=${categoryId}`);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of product categories and find exactly what you're looking for
          </p>
        </div>

        {/* Search Categories */}
        <div className="mb-8">
          <SearchBar
            onSearch={handleSearch}
            placeholder="Search categories..."
            showFilters={false}
            className="max-w-2xl"
          />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredCategories.map((category) => (
            <Card
              key={category.id}
              hover
              padding="lg"
              className="text-center cursor-pointer group transition-all duration-200 hover:scale-105"
              onClick={() => handleCategoryClick(category.id)}
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-200">
                {category.icon}
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {category.name}
              </h3>
              
              <p className="text-gray-600 mb-4">
                {category.count} {category.count === 1 ? 'product' : 'products'}
              </p>
              
              <Button
                variant="outline"
                size="sm"
                className="group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all duration-200"
              >
                Browse Category
              </Button>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredCategories.length === 0 && searchTerm && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 20c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029M5.636 5.636L20.364 20.364" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No categories found</h3>
            <p className="text-gray-500 mb-4">
              Try searching with different keywords
            </p>
            <Button
              variant="outline"
              onClick={() => setSearchTerm('')}
            >
              Clear search
            </Button>
          </div>
        )}

        {/* Featured Categories Section */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Popular Categories
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categoriesWithCounts
              .sort((a, b) => b.count - a.count)
              .slice(0, 4)
              .map((category) => (
                <div
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  className="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group"
                >
                  <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-200">
                    {category.icon}
                  </div>
                  <h4 className="font-medium text-gray-900 text-center text-sm">
                    {category.name}
                  </h4>
                  <Badge variant="secondary" size="sm" className="mt-1">
                    {category.count}
                  </Badge>
                </div>
              ))}
          </div>
        </div>

        {/* Category Stats */}
        <div className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">
              Discover Amazing Products
            </h2>
            <p className="text-indigo-100 mb-6 max-w-2xl mx-auto">
              With over {mockProducts.length} products across {PRODUCT_CATEGORIES.length} categories, 
              we have everything you need for your lifestyle.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">
                  {mockProducts.length}+
                </div>
                <div className="text-indigo-200 text-sm">
                  Products
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">
                  {PRODUCT_CATEGORIES.length}
                </div>
                <div className="text-indigo-200 text-sm">
                  Categories
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">
                  4.5★
                </div>
                <div className="text-indigo-200 text-sm">
                  Avg Rating
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">
                  24/7
                </div>
                <div className="text-indigo-200 text-sm">
                  Support
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/products')}
                className="bg-white text-indigo-600 hover:bg-gray-50"
              >
                Browse All Products
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;
