import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ComparisonProvider } from './context/ComparisonContext';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import CheckoutPage from './pages/Checkout';
import CompareProducts from './pages/CompareProducts';
import AdminDashboard from './pages/AdminDashboard';
import VendorDashboard from './pages/VendorDashboard';
import Support from './pages/Support';
import Help from './pages/Help';
import Shipping from './pages/Shipping';
import Returns from './pages/Returns';
import Privacy from './pages/Privacy';

// Component to conditionally render header based on route
const ConditionalHeader = () => {
  const location = useLocation();
  
  // Routes where header should be hidden (dashboard pages)
  const hideHeaderRoutes = ['/admin/dashboard', '/vendor/dashboard'];
  
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);
  
  return !shouldHideHeader ? <Header /> : null;
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ComparisonProvider>
          <Router>
            <div className="min-h-screen flex flex-col bg-gray-50">
              <ConditionalHeader />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/products/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={
                    <ProtectedRoute allowedRoles={["buyer","vendor","admin"]}>
                      <CheckoutPage />
                    </ProtectedRoute>
                  } />
                  <Route path="/compare" element={<CompareProducts />} />
                  <Route path="/support" element={<Support />} />
                  <Route path="/help" element={<Help />} />
                  <Route path="/shipping" element={<Shipping />} />
                  <Route path="/returns" element={<Returns />} />
                  <Route path="/privacy" element={<Privacy />} />
                  
                  {/* Protected Dashboard Routes */}
                  <Route path="/admin/dashboard" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  } />
                  <Route path="/vendor/dashboard" element={
                    <ProtectedRoute allowedRoles={['vendor']}>
                      <VendorDashboard />
                    </ProtectedRoute>
                  } />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </ComparisonProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;