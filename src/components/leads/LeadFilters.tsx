import React, { useState, useEffect } from 'react';
import { Search, Filter, RefreshCw, FileText, ArrowUpDown } from 'lucide-react';
import { LeadStatus, LeadSource } from '../../types';
import { Button } from '../common/Button';

interface LeadFiltersProps {
  statusFilter: LeadStatus | 'All';
  sourceFilter: LeadSource | 'All';
  searchTerm: string;
  sortOrder: 'latest' | 'oldest';
  onStatusChange: (status: LeadStatus | 'All') => void;
  onSourceChange: (source: LeadSource | 'All') => void;
  onSearchChange: (search: string) => void;
  onSortChange: (sort: 'latest' | 'oldest') => void;
  onResetFilters: () => void;
  onExportCV: () => void;
  isExporting: boolean;
}

export const LeadFilters: React.FC<LeadFiltersProps> = ({
  statusFilter,
  sourceFilter,
  searchTerm,
  sortOrder,
  onStatusChange,
  onSourceChange,
  onSearchChange,
  onSortChange,
  onResetFilters,
  onExportCV,
  isExporting,
}) => {
  const [localSearch, setLocalSearch] = useState(searchTerm);

  // Debounced search logic (400ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      onSearchChange(localSearch);
    }, 400);
    return () => clearTimeout(handler);
  }, [localSearch, onSearchChange]);

  useEffect(() => {
    setLocalSearch(searchTerm);
  }, [searchTerm]);

  const activeFiltersCount = 
    (statusFilter !== 'All' ? 1 : 0) + 
    (sourceFilter !== 'All' ? 1 : 0) + 
    (searchTerm.trim() !== '' ? 1 : 0);

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-xs border border-slate-100 dark:border-slate-700/80 mb-6 transition-colors">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-100 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <Filter className="text-indigo-600 dark:text-indigo-400" size={20} />
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">Advanced Lead Search & Filters</h2>
          {activeFiltersCount > 0 && (
            <span className="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold rounded-full">
              {activeFiltersCount} active
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-2.5 self-end lg:self-center">
          {activeFiltersCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onResetFilters}
              icon={<RefreshCw size={14} />}
              className="text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-semibold"
            >
              Reset Filters
            </Button>
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={onExportCV}
            isLoading={isExporting}
            icon={<FileText size={16} />}
            className="text-xs font-semibold py-2 px-3 shadow-2xs"
            title="Generate professional CV of the searched lead"
          >
            Export CV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
        {/* Search Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search size={18} />
          </div>
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
          />
        </div>

        {/* Status Filter */}
        <div>
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value as LeadStatus | 'All')}
            className="w-full py-2.5 px-3.5 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2394A3B8%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:0.65rem_auto] bg-[position:right_1rem_center] bg-no-repeat"
          >
            <option value="All">All Statuses (4)</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Lost">Lost</option>
          </select>
        </div>

        {/* Source Filter */}
        <div>
          <select
            value={sourceFilter}
            onChange={(e) => onSourceChange(e.target.value as LeadSource | 'All')}
            className="w-full py-2.5 px-3.5 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2394A3B8%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:0.65rem_auto] bg-[position:right_1rem_center] bg-no-repeat"
          >
            <option value="All">All Sources (3)</option>
            <option value="Website">Website</option>
            <option value="Instagram">Instagram</option>
            <option value="Referral">Referral</option>
          </select>
        </div>

        {/* Sort Order */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <ArrowUpDown size={16} />
          </div>
          <select
            value={sortOrder}
            onChange={(e) => onSortChange(e.target.value as 'latest' | 'oldest')}
            className="w-full pl-9 pr-8 py-2.5 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2394A3B8%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:0.65rem_auto] bg-[position:right_1rem_center] bg-no-repeat"
          >
            <option value="latest">Sort: Latest Created First</option>
            <option value="oldest">Sort: Oldest Created First</option>
          </select>
        </div>
      </div>
    </div>
  );
};
