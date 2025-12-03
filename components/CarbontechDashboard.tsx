'use client';

import React, { useState, useCallback } from 'react';
import { Wallet, TrendingUp, ArrowLeftRight, CreditCard, Bell, CircleUserRound, Menu, Settings, Send, LayoutDashboard, CircleAlert, ChevronDown, ArrowUp, ArrowDown } from 'lucide-react';
import StatCard from './StatCard';
import ChartCard from './ChartCard';

const CarbontechDashboard = () => {
  const [selectedMonth, setSelectedMonth] = useState('This Month');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen(prev => !prev);
  }, []);

  const handleMonthChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedMonth(e.target.value);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <h1 className="text-xl font-bold text-gray-900">Carbontech Limited</h1>
              
              <nav className="hidden lg:flex items-center gap-6">
                <a href="#" className="flex items-center gap-2 text-blue-600 font-medium text-sm">
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm">
                  <Wallet className="w-4 h-4" />
                  Wallets
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm">
                  <Send className="w-4 h-4" />
                  Bank Transfer
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm">
                  <ArrowLeftRight className="w-4 h-4" />
                  Transactions
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm">
                  <Settings className="w-4 h-4" />
                  Settings
                </a>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked aria-label="Toggle live mode" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
                <span className="text-sm font-medium text-gray-700">Live</span>
              </div>
              
              <div className="hidden md:block w-px h-4 bg-gray-300"></div>
              
              <span className="hidden md:flex items-center gap-1.5 text-sm text-yellow-600 font-medium px-3 py-1 border border-gray-300 rounded-lg">
                <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full"></span>
                Pending
              </span>
              
              <div className="hidden md:block w-px h-4 bg-gray-300"></div>
              
              <button className="hidden md:block p-2 hover:bg-gray-100 rounded-lg" aria-label="Notifications">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
              
              <div className="hidden md:block w-px h-4 bg-gray-300"></div>
              
              <div className="hidden md:flex items-center gap-1">
                <button className="p-2 hover:bg-gray-100 rounded-lg" aria-label="User profile">
                  <CircleUserRound className="w-5 h-5 text-gray-600" />
                </button>
                <ChevronDown className="w-4 h-4 text-gray-600" />
              </div>

              <button 
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
                onClick={toggleMobileMenu}
                aria-label="Toggle mobile menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav className="lg:hidden mt-4 pt-4 border-t border-gray-200 space-y-2">
              <a href="#" className="flex items-center gap-2 text-blue-600 font-medium text-sm py-2">
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm py-2">
                <Wallet className="w-4 h-4" />
                Wallets
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm py-2">
                <Send className="w-4 h-4" />
                Bank Transfer
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm py-2">
                <ArrowLeftRight className="w-4 h-4" />
                Transactions
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm py-2">
                <Settings className="w-4 h-4" />
                Settings
              </a>
            </nav>
          )}
        </div>
      </header>

      <div className="bg-yellow-50 border-b border-yellow-100">
        <div className="px-4 lg:px-8 py-3">
          <div className="flex items-center justify-center gap-2 text-sm">
            <CircleAlert className="w-5 h-5 text-yellow-600" />
            <span className="text-gray-700">
              Set up your business profile to unlock all features. 
              <button className="ml-2 text-blue-600 hover:underline font-medium">
                Complete Setup
              </button>
            </span>
          </div>
        </div>
      </div>

      <main className="px-4 lg:px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
          <select 
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedMonth}
            onChange={handleMonthChange}
            aria-label="Select time period"
          >
            <option value="This Month" className="text-gray-900">This Month</option>
            <option value="Last Month" className="text-gray-900">Last Month</option>
            <option value="Last 3 Months" className="text-gray-900">Last 3 Months</option>
            <option value="This Year" className="text-gray-900">This Year</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            icon={<Wallet className="w-4 h-4" />}
            title="Available Balance"
            amount="₦0.00"
            subtitle="No available balance"
            actionText="Bank Transfer"
            onAction={() => console.log('Bank Transfer')}
          />
          <StatCard
            icon={
              <div className="p-1 border border-gray-300 rounded">
                <ArrowUp className="w-4 h-4" />
              </div>
            }
            title="Total Inflow"
            amount="₦0.00"
            subtitle="No inflow recorded"
            actionText="View Transactions"
            onAction={() => console.log('View Transactions')}
          />
          <StatCard
            icon={
              <div className="p-1 border border-gray-300 rounded">
                <ArrowDown className="w-4 h-4" />
              </div>
            }
            title="Total Outflow"
            amount="₦0.00"
            subtitle="No outflow recorded"
            actionText="View Transactions"
            onAction={() => console.log('View Transactions')}
          />
          <StatCard
            icon={<Wallet className="w-4 h-4" />}
            title="Total Wallet Count"
            amount="0"
            subtitle="No wallet added yet"
            actionText="View Wallets"
            onAction={() => console.log('View Wallets')}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ChartCard title="Inflow & Outflow Trend" actionText="Explore">
            <div className="h-64 flex items-center justify-center text-gray-400">
              No data available yet
            </div>
          </ChartCard>

          <ChartCard title="Recent Account Sweep" actionText="View All">
            <div className="h-64 flex items-center justify-center text-gray-400">
              No data available yet
            </div>
          </ChartCard>
        </div>

        <ChartCard title="Recent Transactions" actionText="View All">
          <div className="h-64 flex items-center justify-center text-gray-400">
            No data available yet
          </div>
        </ChartCard>
      </main>
    </div>
  );
};

export default CarbontechDashboard;
