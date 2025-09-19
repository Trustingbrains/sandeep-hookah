import React, { useState } from 'react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, MapPin, Clock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, total } = useCart();
  const [selectedAddress, setSelectedAddress] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');

  const addresses = [
    { id: '1', label: 'Home', address: '123 Main Street, New Delhi, 110001' },
    { id: '2', label: 'Office', address: '456 Business Plaza, Gurgaon, 122001' },
  ];

  const timeSlots = [
    '10:00 AM - 12:00 PM',
    '12:00 PM - 02:00 PM',
    '02:00 PM - 04:00 PM',
    '04:00 PM - 06:00 PM',
    '06:00 PM - 08:00 PM',
    '08:00 PM - 10:00 PM',
  ];

  if (cartItems.length === 0) {
    return (
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-12">
            <ShoppingBag className="w-24 h-24 text-gray-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Your cart is empty</h2>
            <p className="text-gray-400 mb-8">Add some premium hookahs and flavors to get started</p>
            <Link to={'/'} ><button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-yellow-500/25 transform hover:scale-105 transition-all duration-200">
              Start Shopping
            </button>
            </Link> 
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-blue-100 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black mb-2">Shopping Cart</h1>
          <p className="text-gray-900">Review your items and proceed to checkout</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className=" lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white backdrop-blur-sm rounded-2xl border-black p-2"
              >
                <div className="flex flex-wrap items-center">
                  {/* Product Image */}
                  <img
                    src={item.product?.image}
                    alt={item.product?.product_name}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-100 object-cover rounded-lg"
                  />

                  {/* Product Info */}
                  <div className="flex-1 min-w-[120px] sm:min-w-[150px] pl-2 sm:pl-3">
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-black">
                      {item.product?.product_name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1 sm:gap-2 mt-1 sm:mt-2">
                      <span
                        className={`px-2 py-1 rounded text-[10px] sm:text-xs font-medium ${
                          item.type === "buy"
                            ? "bg-green-500/20 text-green-900"
                            : "bg-blue-500/20 text-blue-400"
                        }`}
                      >
                        {item.type === "buy" ? "Purchase" : `Rental - ${item.rentalPeriod}`}
                      </span>
                      <span className="text-yellow-400 font-bold text-sm sm:text-lg">
                        ₹{item.product?.price.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controls + Remove (Right aligned) */}
                  <div className="flex items-center gap-2 sm:gap-3 ml-auto mt-2 sm:mt-0">
                    {/* Quantity */}
                    <div className="flex items-center space-x-1 sm:space-x-2">
                      <button
                        onClick={() => updateQuantity(item.product?.id, Math.max(1, item.quintity - 1))}
                        className="p-1 sm:p-2 bg-purple-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                      >
                        <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>

                      <span className="text-black font-bold text-sm sm:text-lg w-6 sm:w-8 text-center">
                        {item.quintity}
                      </span>

                      <button
                        onClick={() => updateQuantity(item.product?.id, item.quintity + 1)}
                        className="p-1 sm:p-2 bg-purple-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                      >
                        <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item.product_id)}
                      className="p-1 sm:p-2 text-white bg-red-500  rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Clear Cart */}
            <div className="text-right">
              <button
                onClick={clearCart}
                className="text-black rounded-lg w-[100px] h-[40px]  font-bold bg-yellow-500 hover:bg-red-400 font-medium transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Checkout Summary */}
          <div className="space-y-6">
            {/* Address Selection */}
            <div className="bg-white backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
              <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                <MapPin className="w-5 h-5 text-yellow-800 mr-2" />
                Delivery Address
              </h3>
              <div className="space-y-3">
                {addresses.map((addr) => (
                  <label
                    key={addr.id}
                    className={`block p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedAddress === addr.id
                        ? 'border-yellow-500 bg-yellow-500/10'
                        : 'border-gray-600 hover:border-gray-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      value={addr.id}
                      onChange={(e) => setSelectedAddress(e.target.value)}
                      className="sr-only"
                    />
                    <div>
                      <div className="font-medium text-black">{addr.label}</div>
                      <div className="text-sm text-gray-900">{addr.address}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Time Slot Selection */}
            <div className="bg-white text-black rounded-2xl border border-gray-700/50 p-6">
              <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                <Clock className="w-5 h-5 text-yellow-900 mr-2" />
                Delivery Time
              </h3>
              <div className="text-black grid grid-cols-2 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedTimeSlot(slot)}
                    className={`p-2 text-sm  rounded-lg border transition-colors ${
                      selectedTimeSlot === slot
                        ? 'border-yellow-500 bg-yellow-500/10 '
                        : 'border-gray-600 text-black hover:border-gray-500'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl border border-gray-700/50 p-6">
              <h3 className="text-xl font-bold text-black mb-4">Order Summary</h3>
              <div className="space-y-">
                <div className="flex justify-between  font-bold">
                  <span className='text-black'>Item Amount</span>
                  <span className='text-yellow-500'>₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span className='text-black'>Delivery Fee</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between  font-bold">
                  <span className='text-black'>GST (18%)</span>
                  <span className='text-yellow-500'>₹{Math.round(total * 0.18).toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-600 pt-3">
                  <div className="flex justify-between text-xl font-bold text-black">
                    <span>Total Amount</span>
                    <span className="text-red-400">
                      ₹{Math.round(total * 1.18).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <Link to={'/payment'} >
              <button
                disabled={!selectedAddress || !selectedTimeSlot}
                className={`w-full mt-6 py-4 bg-[#9B00EF] rounded-xl font-bold transition-all ${
                  selectedAddress && selectedTimeSlot
                    ? 'bg-[#9B00EF] text-black hover:shadow-lg hover:shadow-yellow-500/25 transform hover:scale-105'
                    : 'bg-[#9B00EF] text-gray-400 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center text-white font-semibold  justify-center space-x-2">
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </button>
              </Link> 
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;