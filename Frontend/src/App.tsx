import React, { useState, useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import Desktophome from './Laptop/pages/Desktophome';
import SigneUp from './Laptop/pages/Signeup';
import Login from './Laptop/pages/Login';
import Header from './Laptop/components/Header';
import Footer from './Laptop/components/Footer';
import Cart from './Laptop/components/Cart';
import { CartProvider } from './Laptop/context/CartContext';
import FleverGrid from './Laptop/components/FleverGrid';
import BottomNavigation from './Laptop/components/BottomNavigation';
import HookahGrid from './Laptop/components/HookahGrid';
import ColeGrid from './Laptop/components/ColeGrid';
import AccessoriesGrid from './Laptop/components/AccessoriesGrid';
import OrderTracking from './Laptop/components/OrderTracking';
import PaymentPage from './Laptop/pages/PaymentPage';
import Account from './Laptop/pages/Account';
import Phoneproduct from './Laptop/pages/Phoneproduct';
import ProductDetail from './Laptop/pages/Productdetails';
import Productadmin from './Laptop/Admin/AdminAddProduct';
import MyOrdersPage from './Laptop/pages/MyOredrPage';
import AdminPanel from './Laptop/Admin/Adminpanel';
import AdminLogin from './Laptop/Admin/AdminPages/AdminLogin';


function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    // 🔥 Wrap the whole app with CartProvider
    <CartProvider>
      <div className="bg-white">   
        {/* <Header /> */}

        <Routes>
          <Route path="/" element= {isMobile ? <Phoneproduct/> : <Desktophome />} />
          <Route path="/signup" element={<SigneUp />} />
          <Route path="/login" element={<Login />} />          
          <Route path="/flever" element={<FleverGrid/>} />
          <Route path="/hookah" element={<HookahGrid/>} />
          <Route path="/charcoal" element={<ColeGrid/>} />
          <Route path="/accessories" element={<AccessoriesGrid/>} />
          <Route path="/cart" element={<Cart />} />
          <Route path='/account' element={<Account/>} />
          <Route path='/trackOrder' element={<OrderTracking/>} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path='/myorder' element={<MyOrdersPage/>} />
          

          {/* Admin Routes */}
          <Route path='/admin/productlist' element={<Productadmin/>} />
           <Route path="/admin/login" element={<AdminLogin />} />
           <Route path="/admin" element={<AdminPanel />} />
           <Route path="/admin/*" element={<AdminLogin/>} />
        </Routes>

        {isMobile ? <BottomNavigation/> : <Footer /> }
      </div>
    </CartProvider>  



  );
}

export default App;
