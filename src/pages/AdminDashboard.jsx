import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ProfileEditor from '../components/ProfileEditor';
import ApiService from '../utils/api';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [pendingVendors, setPendingVendors] = useState([]);
  const [pendingProducts, setPendingProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  useEffect(() => {
    if (activeTab === 'overview') {
      loadStats();
    }
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === 'vendors') {
      loadPendingVendors();
    } else if (activeTab === 'products') {
      loadPendingProducts();
    }
  }, [activeTab]);

  const loadStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await ApiService.getAdminStats();
      if (res.success) setStats(res.stats);
      else setError(res.message || 'Failed to load stats');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const loadPendingVendors = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await ApiService.getPendingVendors({ limit: 20 });
      if (res.success) setPendingVendors(res.vendors);
      else setError(res.message || 'Failed to load vendors');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const loadPendingProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await ApiService.getPendingProducts({ limit: 20 });
      if (res.success) setPendingProducts(res.products);
      else setError(res.message || 'Failed to load products');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveVendor = async (id) => {
    await ApiService.approveVendor(id);
    await loadPendingVendors();
  };

  const handleRejectVendor = async (id) => {
    await ApiService.rejectVendor(id);
    await loadPendingVendors();
  };

  const handleApproveProduct = async (id) => {
    await ApiService.approveProduct(id);
    await loadPendingProducts();
  };

  const handleRejectProduct = async (id) => {
    await ApiService.rejectProduct(id);
    await loadPendingProducts();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user.name}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', name: 'Overview', icon: '📊' },
                { id: 'users', name: 'User Management', icon: '👥' },
                { id: 'vendors', name: 'Vendor Approvals', icon: '🏪' },
                { id: 'products', name: 'Product Management', icon: '📦' },
                { id: 'analytics', name: 'Analytics', icon: '📈' },
                { id: 'profile', name: 'Profile', icon: '⚙️' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.icon} {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {loading && (
                <div className="bg-white rounded-lg shadow p-6 col-span-4">Loading...</div>
              )}
              {stats && [
                { label: 'Total Users', value: stats.totalUsers, icon: '👥' },
                { label: 'Pending Vendors', value: stats.vendorsPending, icon: '🏪' },
                { label: 'Total Products', value: stats.totalProducts, icon: '📦' },
                { label: 'Pending Products', value: stats.productsPending, icon: '📝' }
              ].map((stat, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    </div>
                    <div className="text-3xl">{stat.icon}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Vendor Approvals Tab */}
        {activeTab === 'vendors' && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Pending Vendor Approvals</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {loading && (<div className="px-6 py-4">Loading...</div>)}
              {error && (<div className="px-6 py-4 text-red-600">{error}</div>)}
              {pendingVendors.map((vendor) => (
                <div key={vendor._id} className="px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{vendor.name}</h4>
                      <p className="text-sm text-gray-600">{vendor.businessName}</p>
                      <p className="text-xs text-gray-500">{new Date(vendor.createdAt).toLocaleString()}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button onClick={() => handleApproveVendor(vendor._id)} className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors">Approve</button>
                      <button onClick={() => handleRejectVendor(vendor._id)} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors">Reject</button>
                      <button className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors">
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Product Approvals Tab */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Pending Product Approvals</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {loading && (<div className="px-6 py-4">Loading...</div>)}
              {error && (<div className="px-6 py-4 text-red-600">{error}</div>)}
              {pendingProducts.map((product) => (
                <div key={product._id} className="px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{product.name}</h4>
                      <p className="text-sm text-gray-600">SKU: {product.sku} • ${product.price}</p>
                      <p className="text-xs text-gray-500">Vendor: {product.vendor?.businessName || product.vendor?.name}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button onClick={() => handleApproveProduct(product._id)} className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors">Approve</button>
                      <button onClick={() => handleRejectProduct(product._id)} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors">Reject</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <ProfileEditor />
        )}

        {/* Other tabs - placeholder content */}
        {activeTab !== 'overview' && activeTab !== 'vendors' && activeTab !== 'profile' && (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🚧</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Section
              </h3>
              <p className="text-gray-600">This section is under development and will be available soon.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;