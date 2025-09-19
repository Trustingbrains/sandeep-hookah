import React from "react";

const Dashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-4 bg-white rounded-xl shadow text-center">
        <h3 className="text-sm text-gray-500">Total Orders</h3>
        <p className="text-2xl font-bold">120</p>
      </div>
      <div className="p-4 bg-white rounded-xl shadow text-center">
        <h3 className="text-sm text-gray-500">Total Products</h3>
        <p className="text-2xl font-bold">58</p>
      </div>
      <div className="p-4 bg-white rounded-xl shadow text-center">
        <h3 className="text-sm text-gray-500">Customers</h3>
        <p className="text-2xl font-bold">89</p>
      </div>
    </div>
  );
};

export default Dashboard;
