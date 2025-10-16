import React, { useState } from 'react';
import { Search, Filter, X, Calendar, DollarSign, Store } from 'lucide-react';
import { clsx } from 'clsx';

export function SearchBar({ value, onChange, placeholder, variant = 'default' }) {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: '',
    priceRange: '',
    store: '',
    warrantyStatus: ''
  });

  const hasActiveFilters = Object.values(filters).some(filter => filter !== '');

  return (
    <div className="relative">
      {/* Main Search Input */}
      <div className="search-bar flex items-center space-x-3 px-4 py-3">
        <Search className="w-5 h-5 text-text-muted flex-shrink-0" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent outline-none text-text placeholder-text-muted"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="p-1 hover:bg-surface rounded-md transition-colors"
          >
            <X className="w-4 h-4 text-text-muted" />
          </button>
        )}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={clsx(
            "p-1 rounded-md transition-colors",
            hasActiveFilters ? "text-primary bg-primary/10" : "text-text-muted hover:bg-surface"
          )}
        >
          <Filter className="w-4 h-4" />
        </button>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-lg shadow-lg p-4 z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Date Range</span>
              </label>
              <select 
                value={filters.dateRange}
                onChange={(e) => setFilters(prev => ({ ...prev, dateRange: e.target.value }))}
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
              >
                <option value="">All dates</option>
                <option value="last-week">Last week</option>
                <option value="last-month">Last month</option>
                <option value="last-3-months">Last 3 months</option>
                <option value="last-year">Last year</option>
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center space-x-2">
                <DollarSign className="w-4 h-4" />
                <span>Price Range</span>
              </label>
              <select 
                value={filters.priceRange}
                onChange={(e) => setFilters(prev => ({ ...prev, priceRange: e.target.value }))}
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
              >
                <option value="">Any price</option>
                <option value="0-50">$0 - $50</option>
                <option value="50-200">$50 - $200</option>
                <option value="200-1000">$200 - $1,000</option>
                <option value="1000+">$1,000+</option>
              </select>
            </div>

            {/* Store */}
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center space-x-2">
                <Store className="w-4 h-4" />
                <span>Store</span>
              </label>
              <select 
                value={filters.store}
                onChange={(e) => setFilters(prev => ({ ...prev, store: e.target.value }))}
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
              >
                <option value="">All stores</option>
                <option value="apple-store">Apple Store</option>
                <option value="best-buy">Best Buy</option>
                <option value="amazon">Amazon</option>
                <option value="target">Target</option>
              </select>
            </div>

            {/* Warranty Status */}
            <div>
              <label className="block text-sm font-medium mb-2">Warranty Status</label>
              <select 
                value={filters.warrantyStatus}
                onChange={(e) => setFilters(prev => ({ ...prev, warrantyStatus: e.target.value }))}
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
              >
                <option value="">All warranties</option>
                <option value="active">Active</option>
                <option value="expiring-soon">Expiring soon</option>
                <option value="expired">Expired</option>
              </select>
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <button
              onClick={() => setFilters({ dateRange: '', priceRange: '', store: '', warrantyStatus: '' })}
              className="text-sm text-text-muted hover:text-text transition-colors"
            >
              Clear all filters
            </button>
            <button
              onClick={() => setShowFilters(false)}
              className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}