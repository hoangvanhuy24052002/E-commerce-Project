// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { Provider } from 'react-redux';
import store from './redux/store';

// Layout
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';

// Public pages
import HomeScreen from './pages/HomeScreen';
import ProductScreen from './pages/ProductScreen';
import CartScreen from './pages/CartScreen';
import Login from './components/auth/Login';
import RegisterScreen from './pages/RegisterScreen';

// Logged-in pages
import UserDashboard from './components/dashboard/UserDashboard';
import ProfileScreen from './components/dashboard/ProfileScreen';
import OrderHistoryScreen from './components/dashboard/OrderHistoryScreen';
import ShippingAddressScreen from './components/dashboard/ShippingAddressScreen';
import PlaceOrderScreen from './pages/PlaceOrderScreen';
import OrderScreen from './pages/OrderScreen';

// Admin pages
import AdminDashboard from './components/dashboard/AdminDashboard';
import ProductEditScreen from './pages/admin/ProductEditScreen';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Header />
        <main className="py-4">
          <Container>
            <Routes>
              <Route path="/" element={<HomeScreen />} />
              <Route path="/product/:id" element={<ProductScreen />} />
              <Route path="/cart" element={<CartScreen />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<RegisterScreen />} />

              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<UserDashboard />} />
                <Route path="/profile" element={<ProfileScreen />} />
                <Route path="/orders" element={<OrderHistoryScreen />} />
                <Route path="/shipping" element={<ShippingAddressScreen />} />
                <Route path="/placeorder" element={<PlaceOrderScreen />} />
                <Route path="/order/:id" element={<OrderScreen />} />
              </Route>

              <Route element={<ProtectedRoute adminOnly />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/product/:id/edit" element={<ProductEditScreen />} />
              </Route>

              <Route path="*" element={<h1 className="h3">Page not found</h1>} />
            </Routes>
          </Container>
        </main>
        <Footer />
      </Router>
    </Provider>
  );
}

export default App;
