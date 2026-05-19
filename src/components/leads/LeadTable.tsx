import React from 'react';
import { Eye, Edit2, Trash2, Inbox, Calendar, UserCheck, ShieldAlert } from 'lucide-react';
import { Lead, PaginationMeta } from '../../types';
import { Badge } from '../common/Badge';
import { useAuth } from '../../context/AuthContext';

interface LeadTableProps {
  leads: Lead[];
  pagination: PaginationMeta;
  isLoading: boolean;
  onPageChange: (newPage: number) => void;
  onView: (lead: Lead) => void;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
}

export const LeadTable: React.FC<LeadTableProps> = ({
  leads,
  pagination,
  isLoading,
  onPageChange,
  onView,
  onEdit,
  onDelete,
}) => {
  const { isAdmin } = useAuth();

  const getStatusBadge = (status: Lead['status']) => {
    switch (status) {
      case 'New': return <Badge variant="info">New</Badge>;
      case 'Contacted': return <Badge variant="amber">Contacted</Badge>;
      case 'Qualified': return <Badge variant="success">Qualified</Badge>;
      case 'Lost': return <Badge variant="danger">Lost</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  const getSourceBadge = (source: Lead['source']) => {
    switch (source) {
      case 'Website': return <Badge variant="purple">🌐 Website</Badge>;
      case 'Instagram': return <Badge variant="pink">📸 Instagram</Badge>;
      case 'Referral': return <Badge variant="slate">🤝 Referral</Badge>;
      default: return <Badge>{source}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(date);
    } catch {
      return dateString;
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xs border border-slate-100 dark:border-slate-700/80 p-6">
        <div className="space-y-4">
          <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-lg w-1/4 animate-pulse"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="h-16 bg-slate-100 dark:bg-slate-700/50 rounded-xl animate-pulse flex items-center justify-between px-4">
                <div className="w-1/4 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
                <div className="w-1/6 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
                <div className="w-1/6 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
                <div className="w-1/12 h-4 bg-slate-200 dark:bg-slate-600 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xs border border-slate-100 dark:border-slate-700/80 p-12 text-center my-6 animate-fade-in">
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
          <Inbox size={32} />
        </div>
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">No leads match your criteria</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6">
          We couldn't find any leads matching the selected filter options. Try adjusting your status, source, or search query.
        </p>
      </div>
    );
  }

  const startRecord = (pagination.currentPage - 1) * pagination.limit + 1;
  const endRecord = Math.min(pagination.currentPage * pagination.limit, pagination.totalRecords);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xs border border-slate-100 dark:border-slate-700/80 overflow-hidden transition-colors">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-100 dark:border-slate-700 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <th className="py-3.5 px-6">Lead Info</th>
              <th className="py-3.5 px-6">Status</th>
              <th className="py-3.5 px-6">Source</th>
              <th className="py-3.5 px-6">Assigned To</th>
              <th className="py-3.5 px-6">Created At</th>
              <th className="py-3.5 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/80 text-sm">
            {leads.map((lead) => (
              <tr 
                key={lead._id || lead.id} 
                className="hover:bg-slate-50/80 dark:hover:bg-slate-700/40 transition-colors group"
              >
                <td className="py-4 px-6">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {lead.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                      {lead.email}
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6 whitespace-nowrap">
                  {getStatusBadge(lead.status)}
                </td>
                <td className="py-4 px-6 whitespace-nowrap">
                  {getSourceBadge(lead.source)}
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <UserCheck size={14} className="text-slate-400" />
                    <span>{lead.assignedTo ? lead.assignedTo.name : 'Unassigned'}</span>
                  </div>
                </td>
                <td className="py-4 px-6 whitespace-nowrap text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-slate-400" />
                    <span>{formatDate(lead.createdAt)}</span>
                  </div>
                </td>
                <td className="py-4 px-6 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onView(lead)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition cursor-pointer"
                      title="View single lead details"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => onEdit(lead)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/50 transition cursor-pointer"
                      title="Update lead details"
                    >
                      <Edit2 size={18} />
                    </button>

                    {isAdmin ? (
                      <button
                        onClick={() => onDelete(lead)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition cursor-pointer"
                        title="Delete lead (Admin only)"
                      >
                        <Trash2 size={18} />
                      </button>
                    ) : (
                      <div className="relative inline-block group/tooltip">
                        <button
                          disabled
                          className="p-1.5 rounded-lg text-slate-300 dark:text-slate-600 cursor-not-allowed"
                          title="Only Admin role can delete leads"
                        >
                          <Trash2 size={18} />
                        </button>
                        <span className="absolute bottom-full right-0 mb-2 hidden group-hover/tooltip:block w-48 p-2 text-[10px] bg-slate-900 text-white rounded shadow-lg text-center z-10">
                          <ShieldAlert size={12} className="inline mr-1 text-amber-400" /> Only Admin can delete leads
                        </span>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 text-xs text-slate-500 dark:text-slate-400">
        <div>
          Showing <span className="font-bold text-slate-900 dark:text-white">{startRecord}</span> to{' '}
          <span className="font-bold text-slate-900 dark:text-white">{endRecord}</span> of{' '}
          <span className="font-bold text-slate-900 dark:text-white">{pagination.totalRecords}</span> leads
        </div>

        <div className="flex items-center gap-1.5 mt-3 sm:mt-0">
          <button
            onClick={() => onPageChange(pagination.currentPage - 1)}
            disabled={!pagination.hasPrevPage}
            className="px-3 py-1.5 font-semibold rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 transition cursor-pointer"
          >
            Previous
          </button>
          
          <div className="flex items-center gap-1 px-2 font-bold text-slate-800 dark:text-slate-200">
            Page {pagination.currentPage} of {pagination.totalPages}
          </div>

          <button
            onClick={() => onPageChange(pagination.currentPage + 1)}
            disabled={!pagination.hasNextPage}
            className="px-3 py-1.5 font-semibold rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 transition cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
