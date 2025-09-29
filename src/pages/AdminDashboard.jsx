import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import ProfileEditor from '../components/ProfileEditor';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  const stats = [
    { label: 'Total Users', value: '1,234', change: '+12%', icon: '👥' },
    { label: 'Active Vendors', value: '89', change: '+5%', icon: '🏪' },
    { label: 'Total Products', value: '5,672', change: '+18%', icon: '📦' },
    { label: 'Monthly Revenue', value: '$45,678', change: '+25%', icon: '💰' }
  ];

  const recentActivities = [
    { id: 1, action: 'New vendor registration', user: 'TechStore Inc.', time: '2 hours ago', status: 'pending' },
    { id: 2, action: 'Product reported', user: 'iPhone 15 Pro', time: '4 hours ago', status: 'review' },
    { id: 3, action: 'User suspended', user: 'user@example.com', time: '6 hours ago', status: 'completed' },
    { id: 4, action: 'Payment dispute', user: 'Order #12345', time: '8 hours ago', status: 'pending' }
  ];

  const pendingApprovals = [
    { id: 1, vendor: 'TechWorld Store', business: 'Electronics Retailer', submitted: '2024-01-15' },
    { id: 2, vendor: 'Fashion Hub', business: 'Clothing & Accessories', submitted: '2024-01-14' },
    { id: 3, vendor: 'Home Essentials', business: 'Home & Garden', submitted: '2024-01-13' }
  ];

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
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    </div>
                    <div className="text-3xl">{stat.icon}</div>
                  </div>
                  <div className="mt-2">
                    <span className="text-sm text-green-600">{stat.change} from last month</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activities */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Recent Activities</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="px-6 py-4 flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-600">{activity.user} • {activity.time}</p>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      activity.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      activity.status === 'review' ? 'bg-orange-100 text-orange-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {activity.status}
                    </span>
                  </div>
                ))}
              </div>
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
              {pendingApprovals.map((vendor) => (
                <div key={vendor.id} className="px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{vendor.vendor}</h4>
                      <p className="text-sm text-gray-600">{vendor.business}</p>
                      <p className="text-xs text-gray-500">Submitted: {vendor.submitted}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors">
                        Approve
                      </button>
                      <button className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors">
                        Reject
                      </button>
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