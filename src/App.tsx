import React, { useState, useEffect, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { StatsOverview } from './components/dashboard/StatsOverview';
import { LeadFilters } from './components/leads/LeadFilters';
import { LeadTable } from './components/leads/LeadTable';
import { LeadFormModal } from './components/leads/LeadFormModal';
import { LeadDetailsModal } from './components/leads/LeadDetailsModal';
import { CVViewer } from './components/leads/CVViewer';
import { AuthPage } from './components/auth/AuthPage';
import { Button } from './components/common/Button';
import { PlusCircle, AlertOctagon } from 'lucide-react';
import { leadsApi } from './services/api';
import { Lead, LeadStatus, LeadSource, PaginationMeta } from './types';

const Dashboard: React.FC = () => {
  // Filters & Pagination State
  const [page, setPage] = useState<number>(1);
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'All'>('All');
  const [sourceFilter, setSourceFilter] = useState<LeadSource | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'latest' | 'oldest'>('latest');

  // Leads Data State
  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    totalRecords: 0,
    currentPage: 1,
    totalPages: 1,
    limit: 10,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
  const [leadToEdit, setLeadToEdit] = useState<Lead | null>(null);
  const [selectedDetailsLead, setSelectedDetailsLead] = useState<Lead | null>(null);
  const [selectedCVLead, setSelectedCVLead] = useState<Lead | null>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const fetchLeadsData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await leadsApi.getLeads({
        page,
        limit: 10,
        status: statusFilter,
        source: sourceFilter,
        search: searchTerm,
        sort: sortOrder,
      });
      setLeads(res.data);
      setPagination(res.pagination);
    } catch (err) {
      setError((err as Error).message || 'Unable to fetch leads.');
    } finally {
      setIsLoading(false);
    }
  }, [page, statusFilter, sourceFilter, searchTerm, sortOrder]);

  useEffect(() => {
    fetchLeadsData();
  }, [fetchLeadsData]);

  // Reset page to 1 when filters change
  const handleStatusChange = (status: LeadStatus | 'All') => {
    setStatusFilter(status);
    setPage(1);
  };

  const handleSourceChange = (source: LeadSource | 'All') => {
    setSourceFilter(source);
    setPage(1);
  };

  const handleSearchChange = (search: string) => {
    setSearchTerm(search);
    setPage(1);
  };

  const handleSortChange = (sort: 'latest' | 'oldest') => {
    setSortOrder(sort);
    setPage(1);
  };

  const handleResetFilters = () => {
    setStatusFilter('All');
    setSourceFilter('All');
    setSearchTerm('');
    setSortOrder('latest');
    setPage(1);
  };

  // CRUD Actions
  const handleCreateOrUpdateLead = async (data: { name: string; email: string; status: LeadStatus; source: LeadSource; notes?: string }) => {
    if (leadToEdit) {
      await leadsApi.updateLead(leadToEdit._id || leadToEdit.id!, data);
    } else {
      await leadsApi.createLead(data);
    }
    fetchLeadsData();
  };

  const handleDeleteLead = async (lead: Lead) => {
    if (window.confirm(`Are you sure you want to delete ${lead.name}? This action cannot be undone.`)) {
      try {
        await leadsApi.deleteLead(lead._id || lead.id!);
        fetchLeadsData();
      } catch (err) {
        alert((err as Error).message);
      }
    }
  };

  const handleExportCV = async () => {
    setIsExporting(true);
    try {
      // Get the filtered leads to find the lead to generate CV for
      const res = await leadsApi.getLeads({
        page: 1,
        limit: 1, // Just get the first matching lead
        status: statusFilter,
        source: sourceFilter,
        search: searchTerm,
        sort: sortOrder,
      });
      
      if (res.data.length === 0) {
        alert('No leads found matching your search criteria. Please adjust your filters.');
        return;
      }
      
      // Use the first matching lead for CV generation
      setSelectedCVLead(res.data[0]);
    } catch (err) {
      alert('Failed to generate CV: ' + (err as Error).message);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar
        onOpenLoginModal={() => {}}
        onOpenRegisterModal={() => {}}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header section with Create Button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Lead Management Dashboard
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Track, qualify, filter, and export incoming leads in real-time.
            </p>
          </div>

          <div className="flex items-center gap-3 self-stretch sm:self-auto">
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                setLeadToEdit(null);
                setIsFormModalOpen(true);
              }}
              icon={<PlusCircle size={20} />}
              className="w-full sm:w-auto shadow-md shadow-indigo-600/20 font-bold"
            >
              Add New Lead
            </Button>
          </div>
        </div>


        {/* Error notification banner */}
        {error && (
          <div className="my-6 p-4 bg-rose-50 dark:bg-rose-950/50 rounded-2xl border border-rose-200 dark:border-rose-800 flex items-center gap-3 text-rose-800 dark:text-rose-300 text-sm animate-shake">
            <AlertOctagon className="shrink-0 text-rose-600 dark:text-rose-400" size={24} />
            <div>
              <span className="font-bold">Error loading leads: </span>
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Stats Summary */}
        <StatsOverview leads={leads} totalRecordsFromBackend={pagination.totalRecords} />

        {/* Advanced Multi-Filters */}
        <LeadFilters
          statusFilter={statusFilter}
          sourceFilter={sourceFilter}
          searchTerm={searchTerm}
          sortOrder={sortOrder}
          onStatusChange={handleStatusChange}
          onSourceChange={handleSourceChange}
          onSearchChange={handleSearchChange}
          onSortChange={handleSortChange}
          onResetFilters={handleResetFilters}
          onExportCV={handleExportCV}
          isExporting={isExporting}
        />

        {/* Main Leads Table */}
        <LeadTable
          leads={leads}
          pagination={pagination}
          isLoading={isLoading}
          onPageChange={(newPage) => setPage(newPage)}
          onView={(lead) => setSelectedDetailsLead(lead)}
          onEdit={(lead) => {
            setLeadToEdit(lead);
            setIsFormModalOpen(true);
          }}
          onDelete={handleDeleteLead}
        />
      </main>

      <footer className="mt-auto py-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400 dark:text-slate-500">
        <p className="font-medium">LeadPulse Enterprise Dashboard &bull; MERN Architecture with Clean TypeScript Standards</p>
      </footer>

      {/* Form Modal (Create / Edit) */}
      <LeadFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleCreateOrUpdateLead}
        leadToEdit={leadToEdit}
        isLoading={false}
      />

      {/* Details Modal */}
      <LeadDetailsModal
        isOpen={!!selectedDetailsLead}
        onClose={() => setSelectedDetailsLead(null)}
        lead={selectedDetailsLead}
      />

      {/* CV Viewer Modal */}
      {selectedCVLead && (
        <CVViewer
          lead={selectedCVLead}
          onClose={() => setSelectedCVLead(null)}
        />
      )}
    </div>
  );
};

const MainRouter: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 transition-colors">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return <Dashboard />;
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MainRouter />
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
