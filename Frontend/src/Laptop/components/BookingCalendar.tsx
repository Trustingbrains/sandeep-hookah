import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';

const BookingCalendar: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<string>('');

  // Generate calendar days for current month
  const generateCalendarDays = () => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days = [];
    const current = new Date(startDate);
    
    for (let i = 0; i < 42; i++) {
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();
  const today = new Date();
  const currentMonth = today.getMonth();

  const timeSlots = [
    '10:00 AM - 2:00 PM',
    '2:00 PM - 6:00 PM',
    '6:00 PM - 10:00 PM',
    '10:00 PM - 2:00 AM',
  ];

  const products = [
    { id: '1', name: 'Premium Glass Hookah', price: 400, image: 'https://images.pexels.com/photos/6113397/pexels-photo-6113397.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { id: '2', name: 'Arabian Nights Hookah', price: 550, image: 'https://images.pexels.com/photos/7195183/pexels-photo-7195183.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { id: '3', name: 'LED Hookah Base', price: 200, image: 'https://images.pexels.com/photos/6113397/pexels-photo-6113397.jpeg?auto=compress&cs=tinysrgb&w=400' },
  ];

  const bookedDates = [
    new Date(2025, 0, 15),
    new Date(2025, 0, 20),
    new Date(2025, 0, 25),
  ];

  const isDateBooked = (date: Date) => {
    return bookedDates.some(bookedDate => 
      date.toDateString() === bookedDate.toDateString()
    );
  };

  const isPastDate = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const handleDateClick = (date: Date) => {
    if (!isPastDate(date) && !isDateBooked(date)) {
      setSelectedDate(date);
    }
  };

  const handleBooking = () => {
    if (selectedDate && selectedTimeSlot && selectedProduct) {
      alert('Booking confirmed!');
      // Here you would typically make an API call to create the booking
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Book Your Experience
          </h1>
          <p className="text-gray-400 text-lg">
            Schedule your premium hookah session for the perfect time
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <Calendar className="w-6 h-6 text-yellow-400 mr-2" />
                  {today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </h2>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="p-2 text-center text-gray-400 font-medium text-sm">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {calendarDays.map((date, index) => {
                  const isCurrentMonth = date.getMonth() === currentMonth;
                  const isToday = date.toDateString() === today.toDateString();
                  const isSelected = selectedDate?.toDateString() === date.toDateString();
                  const isBooked = isDateBooked(date);
                  const isPast = isPastDate(date);
                  const isDisabled = isPast || isBooked;

                  return (
                    <button
                      key={index}
                      onClick={() => handleDateClick(date)}
                      disabled={isDisabled}
                      className={`
                        p-3 text-center rounded-lg transition-all relative
                        ${!isCurrentMonth ? 'text-gray-600' : ''}
                        ${isToday ? 'ring-2 ring-yellow-400' : ''}
                        ${isSelected ? 'bg-yellow-500 text-black font-bold' : ''}
                        ${isBooked ? 'bg-red-500/20 text-red-400' : ''}
                        ${isPast ? 'text-gray-600 cursor-not-allowed' : ''}
                        ${!isSelected && !isBooked && !isPast && isCurrentMonth ? 'text-white hover:bg-gray-700' : ''}
                        ${isDisabled ? 'cursor-not-allowed' : 'cursor-pointer'}
                      `}
                    >
                      {date.getDate()}
                      {isBooked && (
                        <XCircle className="w-3 h-3 text-red-400 absolute top-1 right-1" />
                      )}
                      {isSelected && (
                        <CheckCircle className="w-3 h-3 text-black absolute top-1 right-1" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-4 mt-6 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                  <span className="text-gray-300">Selected</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-red-500/20 border border-red-500 rounded"></div>
                  <span className="text-gray-300">Booked</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-gray-600 rounded"></div>
                  <span className="text-gray-300">Unavailable</span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Details */}
          <div className="space-y-6">
            {/* Product Selection */}
            <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
              <h3 className="text-xl font-bold text-white mb-4">Select Product</h3>
              <div className="space-y-3">
                {products.map((product) => (
                  <label
                    key={product.id}
                    className={`block p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedProduct === product.id
                        ? 'border-yellow-500 bg-yellow-500/10'
                        : 'border-gray-600 hover:border-gray-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name="product"
                      value={product.id}
                      onChange={(e) => setSelectedProduct(e.target.value)}
                      className="sr-only"
                    />
                    <div className="flex items-center space-x-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-white">{product.name}</div>
                        <div className="text-yellow-400 font-bold">₹{product.price}/day</div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Time Slot Selection */}
            <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <Clock className="w-5 h-5 text-yellow-400 mr-2" />
                Time Slot
              </h3>
              <div className="space-y-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedTimeSlot(slot)}
                    className={`w-full p-3 text-left rounded-lg border transition-colors ${
                      selectedTimeSlot === slot
                        ? 'border-yellow-500 bg-yellow-500/10 text-yellow-400'
                        : 'border-gray-600 text-gray-300 hover:border-gray-500'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Booking Summary */}
            {selectedDate && selectedProduct && selectedTimeSlot && (
              <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
                <h3 className="text-xl font-bold text-white mb-4">Booking Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Date:</span>
                    <span className="text-white font-medium">
                      {selectedDate.toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Time:</span>
                    <span className="text-white font-medium">{selectedTimeSlot}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Product:</span>
                    <span className="text-white font-medium">
                      {products.find(p => p.id === selectedProduct)?.name}
                    </span>
                  </div>
                  <div className="border-t border-gray-600 pt-3">
                    <div className="flex justify-between">
                      <span className="text-white font-bold">Total:</span>
                      <span className="text-yellow-400 font-bold">
                        ₹{products.find(p => p.id === selectedProduct)?.price}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleBooking}
                  className="w-full mt-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold rounded-xl hover:shadow-lg hover:shadow-yellow-500/25 transform hover:scale-105 transition-all duration-200"
                >
                  Confirm Booking
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingCalendar;