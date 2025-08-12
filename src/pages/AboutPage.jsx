import React from 'react';
import Header from '../components/layout/Header';
import { Card, Button } from '../components/ui';

const AboutPage = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      bio: 'Passionate about creating amazing shopping experiences for our customers.',
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      bio: 'Leading our technology initiatives to build the best e-commerce platform.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Design',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
      bio: 'Crafting beautiful and intuitive user experiences that customers love.',
    },
    {
      name: 'David Kim',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      bio: 'Ensuring smooth operations and excellent customer service every day.',
    },
  ];

  const values = [
    {
      icon: '🎯',
      title: 'Customer First',
      description: 'Everything we do is focused on providing the best experience for our customers.',
    },
    {
      icon: '🌟',
      title: 'Quality Products',
      description: 'We carefully curate our product selection to ensure the highest quality standards.',
    },
    {
      icon: '🚀',
      title: 'Innovation',
      description: 'We continuously innovate to bring you the latest and greatest shopping experience.',
    },
    {
      icon: '🤝',
      title: 'Trust & Reliability',
      description: 'Building lasting relationships through transparency and reliable service.',
    },
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '10K+', label: 'Products Sold' },
    { number: '99.9%', label: 'Uptime' },
    { number: '4.8★', label: 'Customer Rating' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About ShopHub
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to revolutionize online shopping by providing an exceptional 
            experience that combines quality products, innovative technology, and outstanding customer service.
          </p>
        </div>

        {/* Story Section */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2020, ShopHub started as a small idea to make online shopping 
                  more personal and enjoyable. We noticed that many e-commerce platforms 
                  felt impersonal and overwhelming, so we set out to create something different.
                </p>
                <p>
                  Today, we're proud to serve thousands of customers worldwide, offering 
                  carefully curated products across multiple categories. Our team works 
                  tirelessly to ensure every interaction with ShopHub is smooth, secure, 
                  and satisfying.
                </p>
                <p>
                  We believe that shopping should be more than just a transaction – it should 
                  be an experience that brings joy and adds value to your life.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
                alt="Our team working"
                className="rounded-2xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 to-purple-600/20 rounded-2xl"></div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
              Our Impact in Numbers
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-indigo-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and help us stay focused on what matters most.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} hover padding="lg" className="text-center">
                <div className="text-4xl mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The passionate people behind ShopHub who work every day to make your shopping experience amazing.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} hover padding="lg" className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-indigo-600 font-medium mb-3 text-sm">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Mission Section */}
        <div className="mb-16">
          <Card padding="xl" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6">
                Our Mission
              </h2>
              <p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto leading-relaxed">
                To create the world's most trusted and enjoyable online shopping destination, 
                where customers can discover amazing products, connect with brands they love, 
                and have their needs met with exceptional service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white text-indigo-600 hover:bg-gray-50"
                >
                  Shop Now
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-indigo-600"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Want to Learn More?
          </h2>
          <p className="text-gray-600 mb-6">
            We'd love to hear from you. Get in touch with any questions or feedback.
          </p>
          <Button variant="primary" size="lg">
            Get in Touch
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
