import React from 'react';
import { Modal } from '../common/Modal';
import { Lead } from '../../types';
import { Badge } from '../common/Badge';
import { Mail, Calendar, UserCheck, Tag, FileText, CheckCircle2 } from 'lucide-react';

interface LeadDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
}

export const LeadDetailsModal: React.FC<LeadDetailsModalProps> = ({ isOpen, onClose, lead }) => {
  if (!lead) return null;

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }).format(date);
    } catch {
      return dateString;
    }
  };

  const getStatusBadge = (status: Lead['status']) => {
    switch (status) {
      case 'New': return <Badge variant="info" className="px-3 py-1 text-sm">New</Badge>;
      case 'Contacted': return <Badge variant="amber" className="px-3 py-1 text-sm">Contacted</Badge>;
      case 'Qualified': return <Badge variant="success" className="px-3 py-1 text-sm">Qualified</Badge>;
      case 'Lost': return <Badge variant="danger" className="px-3 py-1 text-sm">Lost</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Lead Profile Overview" maxWidth="lg">
      <div className="space-y-6">
        {/* Header Profile */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{lead.name}</h2>
            <div className="flex items-center gap-2 mt-1 text-sm text-slate-500 dark:text-slate-400 font-mono">
              <Mail size={14} className="text-indigo-500 shrink-0" />
              <span>{lead.email}</span>
            </div>
          </div>
          <div>{getStatusBadge(lead.status)}</div>
        </div>

        {/* Metadata grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/80">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
              <Tag size={13} /> Source Channel
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-100">{lead.source}</span>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
              <UserCheck size={13} /> Assigned Rep
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-100">
              {lead.assignedTo ? lead.assignedTo.name : 'Unassigned'}
            </span>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
              <Calendar size={13} /> Creation Timestamp
            </span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {formatDate(lead.createdAt)}
            </span>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
              <CheckCircle2 size={13} /> Last Updated
            </span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {formatDate(lead.updatedAt)}
            </span>
          </div>
        </div>

        {/* Notes */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2">
            <FileText size={14} /> Notes & Interaction History
          </span>
          <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
            {lead.notes ? lead.notes : <span className="text-slate-400 italic font-light">No notes logged for this lead yet.</span>}
          </div>
        </div>
      </div>
    </Modal>
  );
};
