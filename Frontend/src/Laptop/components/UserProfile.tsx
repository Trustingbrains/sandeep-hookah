import React, { useState } from 'react';
import { User, Edit2, MapPin, Phone, Mail, Package, Calendar, CreditCard, LogOut, Heart, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const UserProfile: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);

  if (!user) {
    return (
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-12">
            <User className="w-24 h-24 text-gray-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Please login to view your profile</h2>
            <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-yellow-500/25 transform hover:scale-105 transition-all duration-200">
              Login
            </button>
          </div>
        </div>
      </section>
    );
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  const recentOrders = [
    {
      id: '1',
      number: '#HK2025001',
      date: '2025-01-15',
      status: 'delivered',
      total: 850,
      items: ['Premium Glass Hookah', 'Double Apple Flavor']
    },
    {
      id: '2',
      number: '#HK2025002',
      date: '2025-01-16',
      status: 'out_for_delivery',
      total: 2800,
      items: ['Arabian Nights Hookah']
    }
  ];

  const upcomingBookings = [
    {
      id: '1',
      date: '2025-01-18',
      time: '6:00 PM - 10:00 PM',
      product: 'Premium Glass Hookah',
      status: 'confirmed'
    },
    {
      id: '2',
      date: '2025-01-20',
      time: '2:00 PM - 6:00 PM',
      product: 'Arabian Nights Hookah',
      status: 'pending'
    }
  ];

  const wishlistItems = [
    {
      id: '1',
      name: 'LED Hookah Base',
      price: 899,
      image: 'https://images.pexels.com/photos/6113397/pexels-photo-6113397.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '2',
      name: 'Mint Chocolate Flavor',
      price: 349,
      image: 'https://images.pexels.com/photos/8105072/pexels-photo-8105072.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const addresses = [
    {
      id: '1',
      label: 'Home',
      address: '123 Main Street, New Delhi, 110001',
      isDefault: true
    },
    {
      id: '2',
      label: 'Office',
      address: '456 Business Plaza, Gurgaon, 122001',
      isDefault: false
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-white">Personal Information</h3>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center space-x-2 text-yellow-400 hover:text-yellow-300 transition-colors"
              >
                <Edit2 className="w-4 h-4" />
                <span>{isEditing ? 'Cancel' : 'Edit'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    defaultValue={user.name}
                    className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-500"
                  />
                ) : (
                  <div className="text-white font-medium">{user.name}</div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Mobile Number</label>
                <div className="text-white font-medium">+91 {user.mobile}</div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    defaultValue={user.email || ''}
                    className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-500"
                  />
                ) : (
                  <div className="text-white font-medium">{user.email || 'Not provided'}</div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Date of Birth</label>
                {isEditing ? (
                  <input
                    type="date"
                    className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-500"
                  />
                ) : (
                  <div className="text-white font-medium">Not provided</div>
                )}
              </div>
            </div>

            {isEditing && (
              <div className="flex space-x-4">
                <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-yellow-500/25 transform hover:scale-105 transition-all duration-200">
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-700 text-white font-bold px-6 py-3 rounded-xl hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        );

      case 'orders':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Order History</h3>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 bg-gray-800/40 rounded-lg border border-gray-700"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-bold">{order.number}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      order.status === 'delivered' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {order.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                  <div className="text-gray-400 text-sm mb-2">
                    {new Date(order.date).toLocaleDateString()}
                  </div>
                  <div className="text-white text-sm mb-2">
                    Items: {order.items.join(', ')}
                  </div>
                  <div className="text-yellow-400 font-bold">
                    ₹{order.total.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'bookings':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Upcoming Bookings</h3>
            <div className="space-y-4">
              {upcomingBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="p-4 bg-gray-800/40 rounded-lg border border-gray-700"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-bold">{booking.product}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      booking.status === 'confirmed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {booking.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-gray-400 text-sm mb-1">
                    {new Date(booking.date).toLocaleDateString()}
                  </div>
                  <div className="text-white text-sm">
                    {booking.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'wishlist':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Wishlist</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-gray-800/40 rounded-lg border border-gray-700"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="text-white font-medium">{item.name}</h4>
                      <p className="text-yellow-400 font-bold">₹{item.price}</p>
                    </div>
                    <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-yellow-500/25 transform hover:scale-105 transition-all duration-200">
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'addresses':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-white">Saved Addresses</h3>
              <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-yellow-500/25 transform hover:scale-105 transition-all duration-200">
                Add Address
              </button>
            </div>
            <div className="space-y-4">
              {addresses.map((address) => (
                <div
                  key={address.id}
                  className="p-4 bg-gray-800/40 rounded-lg border border-gray-700"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-bold">{address.label}</span>
                    {address.isDefault && (
                      <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs font-medium">
                        DEFAULT
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm">{address.address}</p>
                  <div className="flex space-x-2 mt-3">
                    <button className="text-yellow-400 hover:text-yellow-300 text-sm font-medium">
                      Edit
                    </button>
                    <button className="text-red-400 hover:text-red-300 text-sm font-medium">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Notification Preferences</h3>
            <div className="space-y-4">
              {[
                { label: 'Order Updates', enabled: true },
                { label: 'Promotional Offers', enabled: false },
                { label: 'New Products', enabled: true },
                { label: 'Booking Reminders', enabled: true },
                { label: 'SMS Notifications', enabled: true },
                { label: 'Email Notifications', enabled: false },
              ].map((setting, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-800/40 rounded-lg border border-gray-700"
                >
                  <span className="text-white font-medium">{setting.label}</span>
                  <button
                    className={`w-12 h-6 rounded-full transition-colors ${
                      setting.enabled ? 'bg-yellow-500' : 'bg-gray-600'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 bg-white rounded-full transition-transform ${
                        setting.enabled ? 'translate-x-6' : 'translate-x-0.5'
                      }`}
                    ></div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
              {/* User Avatar */}
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full mx-auto flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-black">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{user.name}</h3>
                <p className="text-gray-400 text-sm">+91 {user.mobile}</p>
              </div>

              {/* Navigation Tabs */}
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors text-left ${
                        activeTab === tab.id
                          ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800/40'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}

                {/* Logout */}
                <button
                  onClick={logout}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/20 transition-colors text-left"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserProfile;