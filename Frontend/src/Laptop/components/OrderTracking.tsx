import React, { useState } from 'react';
import { Package, Truck, MapPin, Clock, CheckCircle, Phone } from 'lucide-react';

const OrderTracking: React.FC = () => {
  const [selectedOrder, setSelectedOrder] = useState('1');

  const orders = [
    {
      id: '1',
      orderNumber: '#HK2025001',
      status: 'delivered',
      placedAt: '2025-01-15T10:30:00',
      deliveredAt: '2025-01-15T11:15:00',
      items: [
        { name: 'Premium Glass Hookah', quantity: 1, type: 'rent', period: 'daily' },
        { name: 'Double Apple Flavor', quantity: 2, type: 'buy' }
      ],
      total: 850,
      rider: {
        name: 'Rajesh Kumar',
        phone: '+91 98765 43210',
        rating: 4.8
      },
      address: '123 Main Street, New Delhi, 110001'
    },
    {
      id: '2',
      orderNumber: '#HK2025002',
      status: 'out_for_delivery',
      placedAt: '2025-01-16T14:20:00',
      estimatedDelivery: '2025-01-16T15:30:00',
      items: [
        { name: 'Arabian Nights Hookah', quantity: 1, type: 'rent', period: 'weekly' }
      ],
      total: 2800,
      rider: {
        name: 'Mohammed Ali',
        phone: '+91 87654 32109',
        rating: 4.9
      },
      address: '456 Business Plaza, Gurgaon, 122001'
    },
    {
      id: '3',
      orderNumber: '#HK2025003',
      status: 'preparing',
      placedAt: '2025-01-16T16:45:00',
      estimatedDelivery: '2025-01-16T17:45:00',
      items: [
        { name: 'Mint Chocolate Flavor', quantity: 3, type: 'buy' },
        { name: 'LED Hookah Base', quantity: 1, type: 'rent', period: 'daily' }
      ],
      total: 1247,
      address: '789 Tech Park, Bangalore, 560001'
    }
  ];

  const currentOrder = orders.find(order => order.id === selectedOrder);

  const getStatusSteps = (status: string) => {
    const steps = [
      { key: 'placed', label: 'Order Placed', icon: Package },
      { key: 'preparing', label: 'Preparing', icon: Clock },
      { key: 'out_for_delivery', label: 'Out for Delivery', icon: Truck },
      { key: 'delivered', label: 'Delivered', icon: CheckCircle }
    ];

    const statusOrder = ['placed', 'preparing', 'out_for_delivery', 'delivered'];
    const currentIndex = statusOrder.indexOf(status);

    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      active: index === currentIndex
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'text-green-400';
      case 'out_for_delivery': return 'text-blue-400';
      case 'preparing': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Track Your Orders
          </h1>
          <p className="text-gray-900 text-lg">
            Monitor your hookah deliveries and rentals in real-time
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Order List */}
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                onClick={() => setSelectedOrder(order.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedOrder === order.id
                    ? 'bg-yellow-500/10 border-yellow-500'
                    : 'bg-gray-900/60 border-gray-700 hover:border-gray-600'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-bold">{order.orderNumber}</span>
                  <span className={`text-sm font-medium ${getStatusColor(order.status)}`}>
                    {order.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
                <div className="text-gray-400 text-sm">
                  {formatDate(order.placedAt)}
                </div>
                <div className="text-yellow-400 font-bold">
                  ₹{order.total.toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          {/* Order Details */}
          <div className="lg:col-span-2">
            {currentOrder && (
              <div className="space-y-6">
                {/* Order Header */}
                <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-white">
                      {currentOrder.orderNumber}
                    </h2>
                    <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                      currentOrder.status === 'delivered' ? 'bg-green-500/20 text-green-400' :
                      currentOrder.status === 'out_for_delivery' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {currentOrder.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-400">Placed:</span>
                      <span className="text-white ml-2">
                        {formatDate(currentOrder.placedAt)} at {formatTime(currentOrder.placedAt)}
                      </span>
                    </div>
                    {currentOrder.deliveredAt && (
                      <div>
                        <span className="text-gray-400">Delivered:</span>
                        <span className="text-white ml-2">
                          {formatTime(currentOrder.deliveredAt)}
                        </span>
                      </div>
                    )}
                    {currentOrder.estimatedDelivery && !currentOrder.deliveredAt && (
                      <div>
                        <span className="text-gray-400">Estimated:</span>
                        <span className="text-white ml-2">
                          {formatTime(currentOrder.estimatedDelivery)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Order Status Timeline */}
                <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-xl font-bold text-white mb-6">Order Status</h3>
                  
                  <div className="relative">
                    {getStatusSteps(currentOrder.status).map((step, index) => {
                      const Icon = step.icon;
                      return (
                        <div key={step.key} className="flex items-center mb-8 last:mb-0">
                          <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                            step.completed 
                              ? 'bg-yellow-500 border-yellow-500' 
                              : 'bg-gray-800 border-gray-600'
                          }`}>
                            <Icon className={`w-5 h-5 ${
                              step.completed ? 'text-black' : 'text-gray-400'
                            }`} />
                          </div>
                          
                          <div className="ml-4 flex-1">
                            <div className={`font-medium ${
                              step.completed ? 'text-white' : 'text-gray-400'
                            }`}>
                              {step.label}
                            </div>
                            {step.active && (
                              <div className="text-sm text-yellow-400 mt-1">
                                {step.key === 'preparing' && 'Your order is being prepared'}
                                {step.key === 'out_for_delivery' && 'On the way to your location'}
                              </div>
                            )}
                          </div>

                          {index < getStatusSteps(currentOrder.status).length - 1 && (
                            <div className={`absolute left-6 top-12 w-0.5 h-8 ${
                              step.completed ? 'bg-yellow-500' : 'bg-gray-600'
                            }`}></div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Rider Info */}
                {currentOrder.rider && (
                  <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
                    <h3 className="text-xl font-bold text-white mb-4">Delivery Partner</h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                          <span className="text-black font-bold">
                            {currentOrder.rider.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="text-white font-medium">{currentOrder.rider.name}</div>
                          <div className="text-gray-400 text-sm">⭐ {currentOrder.rider.rating}</div>
                        </div>
                      </div>
                      <button className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                        <Phone className="w-4 h-4" />
                        <span>Call</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Delivery Address */}
                <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <MapPin className="w-5 h-5 text-yellow-400 mr-2" />
                    Delivery Address
                  </h3>
                  <p className="text-gray-300">{currentOrder.address}</p>
                </div>

                {/* Order Items */}
                <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Order Items</h3>
                  <div className="space-y-3">
                    {currentOrder.items.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-800/40 rounded-lg">
                        <div>
                          <div className="text-white font-medium">{item.name}</div>
                          <div className="text-sm text-gray-400">
                            {item.type === 'buy' ? 'Purchase' : `Rental - ${item.period}`} • Qty: {item.quantity}
                          </div>
                        </div>
                        <div className={`px-2 py-1 rounded text-xs font-medium ${
                          item.type === 'buy' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          {item.type.toUpperCase()}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-600 mt-4 pt-4">
                    <div className="flex justify-between text-xl font-bold">
                      <span className="text-white">Total</span>
                      <span className="text-yellow-400">₹{currentOrder.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderTracking;