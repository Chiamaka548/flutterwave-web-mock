import React, { useState } from 'react';
import { Search, Bell, User, TrendingUp, Download, ChevronRight, Home, CreditCard, Clock, HelpCircle, X, Filter, Users, Settings, DollarSign, CheckCircle, AlertCircle } from 'lucide-react';

export default function FlutterwaveDashboard() {
  const [activeView, setActiveView] = useState('dashboard');
  const [showSupport, setShowSupport] = useState(false);

  const settlements = [
    { id: 1, amount: 245800, date: 'Today', time: '2:30 PM', status: 'pending' },
    { id: 2, amount: 892150, date: 'Dec 3', time: '11:45 AM', status: 'completed' },
    { id: 3, amount: 567320, date: 'Dec 2', time: '3:15 PM', status: 'completed' },
    { id: 4, amount: 423680, date: 'Dec 1', time: '4:20 PM', status: 'completed' },
  ];

  const transactions = [
    { id: 'TXN8821', customer: 'Chiamaka N.', amount: 15400, time: '2 mins ago', status: 'success' },
    { id: 'TXN8820', customer: 'Ifeoluwa O.', amount: 8900, time: '12 mins ago', status: 'success' },
    { id: 'TXN8819', customer: 'Sarah N.', amount: 45200, time: '28 mins ago', status: 'success' },
    { id: 'TXN8818', customer: 'Obiamaka N.', amount: 3800, time: '1 hr ago', status: 'failed' },
  ];

  const customers = [
    { id: 1, name: 'Chiamaka N.', email: 'adebayo@example.com', total: 245800, transactions: 12, status: 'active' },
    { id: 2, name: 'Ifeoluwa O.', email: 'chioma@example.com', total: 892150, transactions: 34, status: 'active' },
    { id: 3, name: 'Sarah N.', email: 'emeka@example.com', total: 567320, transactions: 21, status: 'active' },
    { id: 4, name: 'Obiamaka N.', email: 'fatima@example.com', total: 423680, transactions: 15, status: 'inactive' },
  ];

  const supportTopics = [
    { title: 'Settlement delayed', icon: Clock, quick: true },
    { title: 'Transaction failed', icon: X, quick: true },
    { title: 'Account verification', icon: CheckCircle, quick: false },
    { title: 'API integration help', icon: Settings, quick: false },
  ];

  const formatCurrency = (amount) => {
    return `₦${amount.toLocaleString()}`;
  };

  const Sidebar = () => (
    <div className="w-60 bg-gray-900 text-white flex-shrink-0 flex flex-col h-screen">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-orange-500">Flutterwave</h1>
      </div>
      <nav className="flex-1">
        <SidebarItem icon={Home} label="Dashboard" active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
        <SidebarItem icon={CreditCard} label="Settlements" active={activeView === 'settlements'} onClick={() => setActiveView('settlements')} />
        <SidebarItem icon={Clock} label="Transactions" active={activeView === 'transactions'} onClick={() => setActiveView('transactions')} />
        <SidebarItem icon={Users} label="Customers" active={activeView === 'customers'} onClick={() => setActiveView('customers')} />
        <SidebarItem icon={HelpCircle} label="Support" active={false} onClick={() => setShowSupport(true)} />
        <SidebarItem icon={Settings} label="Settings" active={activeView === 'settings'} onClick={() => setActiveView('settings')} />
      </nav>
    </div>
  );

  const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-6 py-3 transition-colors ${
        active 
          ? 'bg-orange-500/10 text-orange-500 border-r-4 border-orange-500' 
          : 'text-gray-400 hover:bg-white/5 hover:text-white'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  const Header = () => (
    <div className="bg-white border-b border-gray-200 px-4 md:px-8 py-5">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">
            {activeView === 'dashboard' && 'Dashboard'}
            {activeView === 'settlements' && 'Settlements'}
            {activeView === 'transactions' && 'Transactions'}
            {activeView === 'customers' && 'Customers'}
            {activeView === 'settings' && 'Settings'}
          </h2>
          <p className="text-sm text-gray-500 mt-1">Welcome back, here's your business overview</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:flex-initial">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search transactions..."
              className="pl-10 pr-4 py-2 w-full md:w-72 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Bell size={20} className="text-gray-600" />
          </button>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <User size={20} className="text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );

  const StatCard = ({ label, value, change, gradient, icon: Icon }) => (
    <div className={`${gradient ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white' : 'bg-white border border-gray-200'} rounded-2xl p-6 relative overflow-hidden`}>
      {gradient && <div className="absolute right-0 bottom-0 w-24 h-24 bg-white/10 rounded-full translate-x-8 translate-y-8" />}
      <div className="flex items-start justify-between mb-2">
        <p className={`text-sm ${gradient ? 'text-white/90' : 'text-gray-600'}`}>{label}</p>
        {Icon && <Icon size={20} className={gradient ? 'text-white/80' : 'text-gray-400'} />}
      </div>
      <p className="text-2xl md:text-3xl font-bold mb-3">{value}</p>
      {change && <p className="text-sm text-green-600 font-medium">{change}</p>}
      {gradient && (
        <button className="mt-4 bg-white text-orange-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
          Withdraw Funds
        </button>
      )}
    </div>
  );

  const DashboardView = () => (
    <div className="p-4 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
        <StatCard label="Available Balance" value={formatCurrency(1247890)} gradient icon={DollarSign} />
        <StatCard label="Today's Volume" value={formatCurrency(245800)} change="↑ 12% from yesterday" icon={TrendingUp} />
        <StatCard label="Total Transactions" value="127" change="↑ 8% from yesterday" icon={Clock} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-base md:text-lg font-bold text-gray-900">Recent Settlements</h3>
            <button className="text-orange-600 font-semibold text-sm hover:text-orange-700 flex items-center gap-1">
              View all <ChevronRight size={16} />
            </button>
          </div>
          <div>
            {settlements.map((settlement) => (
              <div key={settlement.id} className="px-4 md:px-6 py-4 border-b border-gray-100 last:border-b-0 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 p-3 rounded-xl">
                    <TrendingUp className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{formatCurrency(settlement.amount)}</p>
                    <p className="text-sm text-gray-500">{settlement.date} • {settlement.time}</p>
                  </div>
                </div>
                <span className={`px-4 py-1.5 rounded-full text-sm font-semibold self-start sm:self-auto ${
                  settlement.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {settlement.status === 'completed' ? '✓ Completed' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-base md:text-lg font-bold text-gray-900">Recent Transactions</h3>
            <button className="text-orange-600 font-semibold text-sm hover:text-orange-700 flex items-center gap-1">
              View all <ChevronRight size={16} />
            </button>
          </div>
          <div>
            {transactions.map((txn) => (
              <div key={txn.id} className="px-4 md:px-6 py-4 border-b border-gray-100 last:border-b-0 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 p-3 rounded-xl">
                    <DollarSign className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{txn.customer}</p>
                    <p className="text-sm text-gray-500">#{txn.id} • {txn.time}</p>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-semibold text-gray-900">{formatCurrency(txn.amount)}</p>
                  <p className={`text-sm font-semibold ${txn.status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                    {txn.status === 'success' ? '✓ Success' : '✗ Failed'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const SettlementsView = () => (
    <div className="p-4 md:p-8">
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <h3 className="text-base md:text-lg font-bold text-gray-900">All Settlements</h3>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 self-start">
            <Filter size={16} />
            <span className="text-sm font-medium">Filter</span>
          </button>
        </div>
        <div>
          {[...settlements, ...settlements].map((settlement, idx) => (
            <div key={idx} className="px-4 md:px-6 py-4 border-b border-gray-100 last:border-b-0 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <TrendingUp className="text-orange-600" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{formatCurrency(settlement.amount)}</p>
                  <p className="text-sm text-gray-500">{settlement.date} • {settlement.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                  settlement.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {settlement.status === 'completed' ? '✓ Completed' : 'Processing'}
                </span>
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <Download size={20} className="text-gray-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const TransactionsView = () => (
    <div className="p-4 md:p-8">
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <h3 className="text-base md:text-lg font-bold text-gray-900">All Transactions</h3>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 self-start">
            <Filter size={16} />
            <span className="text-sm font-medium">Filter</span>
          </button>
        </div>
        <div>
          {[...transactions, ...transactions, ...transactions].map((txn, idx) => (
            <div key={idx} className="px-4 md:px-6 py-4 border-b border-gray-100 last:border-b-0 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <DollarSign className="text-orange-600" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{txn.customer}</p>
                  <p className="text-sm text-gray-500">#{txn.id} • {txn.time}</p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-semibold text-gray-900">{formatCurrency(txn.amount)}</p>
                <p className={`text-sm font-semibold ${txn.status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                  {txn.status === 'success' ? '✓ Success' : '✗ Failed'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CustomersView = () => (
    <div className="p-4 md:p-8">
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <h3 className="text-base md:text-lg font-bold text-gray-900">All Customers</h3>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 self-start">
            <Filter size={16} />
            <span className="text-sm font-medium">Filter</span>
          </button>
        </div>
        <div>
          {customers.map((customer) => (
            <div key={customer.id} className="px-4 md:px-6 py-4 border-b border-gray-100 last:border-b-0 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <User className="text-orange-600" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{customer.name}</p>
                  <p className="text-sm text-gray-500">{customer.email}</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="text-left sm:text-right">
                  <p className="font-semibold text-gray-900">{formatCurrency(customer.total)}</p>
                  <p className="text-sm text-gray-500">{customer.transactions} transactions</p>
                </div>
                <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                  customer.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                }`}>
                  {customer.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const SettingsView = () => (
    <div className="p-4 md:p-8">
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-6">Settings</h3>
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Account Settings</h4>
            <p className="text-sm text-gray-500">Manage your account preferences and security settings.</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Business Information</h4>
            <p className="text-sm text-gray-500">Update your business details and documents.</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">API Keys</h4>
            <p className="text-sm text-gray-500">Manage your API keys and webhooks.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const SupportModal = () => (
    showSupport && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowSupport(false)}>
        <div className="bg-white rounded-2xl p-6 md:p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900">Quick Support</h3>
            <button onClick={() => setShowSupport(false)} className="text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>
          <div className="space-y-3 mb-6">
            {supportTopics.map((topic, idx) => {
              const IconComponent = topic.icon;
              return (
                <button key={idx} className="w-full bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 text-left transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <IconComponent size={24} className="text-orange-600" />
                      <div>
                        <p className="font-semibold text-gray-900">{topic.title}</p>
                        {topic.quick && <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                          <CheckCircle size={12} /> Quick resolution
                        </p>}
                      </div>
                    </div>
                    <ChevronRight className="text-gray-400" size={20} />
                  </div>
                </button>
              );
            })}
          </div>
          <button className="w-full bg-orange-600 text-white py-3 rounded-xl font-semibold hover:bg-orange-700 transition-colors">
            Chat with Support
          </button>
        </div>
      </div>
    )
  );

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto">
          {activeView === 'dashboard' && <DashboardView />}
          {activeView === 'settlements' && <SettlementsView />}
          {activeView === 'transactions' && <TransactionsView />}
          {activeView === 'customers' && <CustomersView />}
          {activeView === 'settings' && <SettingsView />}
        </div>
      </div>
      <SupportModal />
    </div>
  );
}