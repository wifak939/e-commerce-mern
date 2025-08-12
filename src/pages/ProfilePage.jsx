import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Header from '../components/layout/Header';
import { Card, Button, Input, Badge } from '../components/ui';
import { formatCurrency, formatDate } from '../utils/helpers';
import { mockOrders } from '../utils/mockData';

const ProfilePage = () => {
  const { user, updateUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    dateOfBirth: user?.dateOfBirth || '',
    skinType: user?.skinType || '',
    skinTone: user?.skinTone || '',
    beautyGoals: user?.beautyGoals || [],
    address: {
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zipCode: user?.address?.zipCode || '',
      country: user?.address?.country || '',
    },
  });

  const tabs = [
    { id: 'profile', name: 'Profile', icon: '👤' },
    { id: 'beauty', name: 'Beauty Profile', icon: '✨' },
    { id: 'orders', name: 'Order History', icon: '📦' },
    { id: 'wishlist', name: 'Wishlist', icon: '💖' },
    { id: 'settings', name: 'Settings', icon: '⚙️' },
  ];

  const skinTypes = ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'];
  const skinTones = ['Fair', 'Light', 'Medium', 'Tan', 'Deep', 'Rich'];
  const beautyGoalOptions = [
    'Anti-Aging', 'Acne Treatment', 'Hydration', 'Brightening', 
    'Even Skin Tone', 'Sun Protection', 'Sensitive Skin Care'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleBeautyGoalToggle = (goal) => {
    setFormData(prev => ({
      ...prev,
      beautyGoals: prev.beautyGoals.includes(goal)
        ? prev.beautyGoals.filter(g => g !== goal)
        : [...prev.beautyGoals, goal],
    }));
  };

  const handleSave = () => {
    updateUser(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      dateOfBirth: user?.dateOfBirth || '',
      skinType: user?.skinType || '',
      skinTone: user?.skinTone || '',
      beautyGoals: user?.beautyGoals || [],
      address: {
        street: user?.address?.street || '',
        city: user?.address?.city || '',
        state: user?.address?.state || '',
        zipCode: user?.address?.zipCode || '',
        country: user?.address?.country || '',
      },
    });
    setIsEditing(false);
  };

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
        {!isEditing ? (
          <Button variant="outline" onClick={() => setIsEditing(true)}>
            Edit Profile
          </Button>
        ) : (
          <div className="space-x-2">
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          disabled={!isEditing}
        />
        <Input
          label="Email Address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          disabled={!isEditing}
        />
        <Input
          label="Phone Number"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          disabled={!isEditing}
        />
        <Input
          label="Date of Birth"
          type="date"
          name="dateOfBirth"
          value={formData.dateOfBirth}
          onChange={handleInputChange}
          disabled={!isEditing}
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Address</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Input
              label="Street Address"
              name="address.street"
              value={formData.address.street}
              onChange={handleInputChange}
              disabled={!isEditing}
            />
          </div>
          <Input
            label="City"
            name="address.city"
            value={formData.address.city}
            onChange={handleInputChange}
            disabled={!isEditing}
          />
          <Input
            label="State"
            name="address.state"
            value={formData.address.state}
            onChange={handleInputChange}
            disabled={!isEditing}
          />
          <Input
            label="ZIP Code"
            name="address.zipCode"
            value={formData.address.zipCode}
            onChange={handleInputChange}
            disabled={!isEditing}
          />
          <Input
            label="Country"
            name="address.country"
            value={formData.address.country}
            onChange={handleInputChange}
            disabled={!isEditing}
          />
        </div>
      </div>
    </div>
  );

  const renderBeautyTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Beauty Profile</h2>
      <p className="text-gray-600">Help us recommend the perfect products for you</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Skin Type
          </label>
          <select
            name="skinType"
            value={formData.skinType}
            onChange={handleInputChange}
            disabled={!isEditing}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 disabled:bg-gray-50"
          >
            <option value="">Select your skin type</option>
            {skinTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Skin Tone
          </label>
          <select
            name="skinTone"
            value={formData.skinTone}
            onChange={handleInputChange}
            disabled={!isEditing}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 disabled:bg-gray-50"
          >
            <option value="">Select your skin tone</option>
            {skinTones.map(tone => (
              <option key={tone} value={tone}>{tone}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Beauty Goals
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {beautyGoalOptions.map(goal => (
            <label key={goal} className="flex items-center">
              <input
                type="checkbox"
                checked={formData.beautyGoals.includes(goal)}
                onChange={() => handleBeautyGoalToggle(goal)}
                disabled={!isEditing}
                className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded disabled:opacity-50"
              />
              <span className="ml-2 text-sm text-gray-700">{goal}</span>
            </label>
          ))}
        </div>
      </div>

      {!isEditing && (
        <Button variant="outline" onClick={() => setIsEditing(true)}>
          Update Beauty Profile
        </Button>
      )}
    </div>
  );

  const renderOrdersTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Order History</h2>
      
      <div className="space-y-4">
        {mockOrders.map(order => (
          <Card key={order.id} padding="lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-2">
                  <h3 className="font-semibold text-gray-900">Order #{order.id}</h3>
                  <Badge 
                    variant={order.status === 'delivered' ? 'success' : 'primary'}
                  >
                    {order.status}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  Placed on {formatDate(order.date)}
                </p>
                <p className="text-sm text-gray-600">
                  {order.items.length} item{order.items.length > 1 ? 's' : ''}
                </p>
              </div>
              <div className="mt-4 md:mt-0 md:text-right">
                <p className="text-lg font-semibold text-gray-900">
                  {formatCurrency(order.total)}
                </p>
                <Button variant="outline" size="sm" className="mt-2">
                  View Details
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderWishlistTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">My Wishlist</h2>
      <div className="text-center py-12">
        <div className="text-6xl mb-4">💖</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Your wishlist is empty</h3>
        <p className="text-gray-600 mb-6">Save your favorite beauty products here</p>
        <Button variant="primary">Browse Products</Button>
      </div>
    </div>
  );

  const renderSettingsTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Account Settings</h2>
      
      <Card padding="lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
        <div className="space-y-4">
          <label className="flex items-center">
            <input type="checkbox" defaultChecked className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded" />
            <span className="ml-3 text-sm text-gray-700">Email notifications for new products</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" defaultChecked className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded" />
            <span className="ml-3 text-sm text-gray-700">Beauty tips and tutorials</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded" />
            <span className="ml-3 text-sm text-gray-700">SMS notifications</span>
          </label>
        </div>
      </Card>

      <Card padding="lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Privacy</h3>
        <div className="space-y-4">
          <label className="flex items-center">
            <input type="checkbox" defaultChecked className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded" />
            <span className="ml-3 text-sm text-gray-700">Allow personalized product recommendations</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded" />
            <span className="ml-3 text-sm text-gray-700">Share beauty profile for better matching</span>
          </label>
        </div>
      </Card>

      <Card padding="lg" className="border-red-200">
        <h3 className="text-lg font-semibold text-red-900 mb-4">Danger Zone</h3>
        <div className="space-y-4">
          <Button variant="outline" className="border-red-300 text-red-700 hover:bg-red-50">
            Change Password
          </Button>
          <Button variant="danger" onClick={logout}>
            Sign Out
          </Button>
        </div>
      </Card>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileTab();
      case 'beauty':
        return renderBeautyTab();
      case 'orders':
        return renderOrdersTab();
      case 'wishlist':
        return renderWishlistTab();
      case 'settings':
        return renderSettingsTab();
      default:
        return renderProfileTab();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="mb-8">
          <Card padding="lg" className="bg-gradient-to-r from-pink-500 to-rose-600 text-white">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold">
                  {user?.name?.charAt(0) || 'U'}
                </span>
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">
                  Welcome back, {user?.name || 'Beauty Lover'}!
                </h1>
                <p className="text-pink-100">
                  Manage your beauty journey and discover new favorites
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card padding="none" className="overflow-hidden">
              <nav className="space-y-1">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-6 py-4 text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-pink-50 text-pink-700 border-r-2 border-pink-500'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    <span className="font-medium">{tab.name}</span>
                  </button>
                ))}
              </nav>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card padding="lg">
              {renderTabContent()}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
