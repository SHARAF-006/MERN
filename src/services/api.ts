import { 
  AuthResponse, 
  LeadsResponse, 
  Lead, 
  LeadFilterParams, 
  CreateLeadPayload, 
  UpdateLeadPayload, 
  User 
} from '../types';
import { INITIAL_LEADS, INITIAL_USERS } from './mockData';

const BASE_URL = '/api/v1';

const LEADS_STORAGE_KEY = 'leadpulse_leads_v2';
const USERS_STORAGE_KEY = 'leadpulse_users_v2';

const getStoredLeads = (): Lead[] => {
  try {
    const stored = localStorage.getItem(LEADS_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (err) {
    console.error('Error reading leads from localStorage', err);
  }
  return [...INITIAL_LEADS];
};

const getStoredUsers = (): User[] => {
  try {
    const stored = localStorage.getItem(USERS_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (err) {
    console.error('Error reading users from localStorage', err);
  }
  return [...INITIAL_USERS];
};

const saveStoredLeads = (leads: Lead[]) => {
  try {
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
  } catch (err) {
    console.error('Error saving leads to localStorage', err);
  }
};

const saveStoredUsers = (users: User[]) => {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (err) {
    console.error('Error saving users to localStorage', err);
  }
};

// In-memory state synchronized with localStorage
let mockLeads: Lead[] = getStoredLeads();
let mockUsers: User[] = getStoredUsers();

const isServerAvailable = async (): Promise<boolean> => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1000);
    const res = await fetch('http://localhost:5000/health', { signal: controller.signal });
    clearTimeout(timeoutId);
    return res.ok;
  } catch {
    return false;
  }
};

const getHeaders = () => {
  const token = localStorage.getItem('token') || 'mock-jwt-token-123';
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
};

export const authApi = {
  login: async (email: string, role?: 'admin' | 'sales'): Promise<AuthResponse> => {
    const live = await isServerAvailable();
    if (live) {
      const res = await fetch(`http://localhost:5000${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: 'password123' }),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Login failed');
      }
      const data = await res.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      return data;
    }

    // Mock Fallback
    let user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      // Create user if not found in mock
      user = {
        id: `user_${Date.now()}`,
        name: email.split('@')[0].toUpperCase(),
        email: email.toLowerCase(),
        role: role || (email.includes('admin') ? 'admin' : 'sales'),
        createdAt: new Date().toISOString()
      };
      mockUsers.push(user);
      saveStoredUsers(mockUsers);
    }
    const token = `jwt_mock_${user.id}`;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));

    return {
      success: true,
      message: 'Logged in successfully',
      token,
      user
    };
  },

  register: async (name: string, email: string, role: 'admin' | 'sales'): Promise<AuthResponse> => {
    const live = await isServerAvailable();
    if (live) {
      const res = await fetch(`http://localhost:5000${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password: 'password123', role }),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Registration failed');
      }
      const data = await res.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      return data;
    }

    // Mock Fallback
    if (mockUsers.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('Email is already registered');
    }
    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      email: email.toLowerCase(),
      role,
      createdAt: new Date().toISOString()
    };
    mockUsers.push(newUser);
    saveStoredUsers(mockUsers);

    const token = `jwt_mock_${newUser.id}`;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(newUser));

    return {
      success: true,
      message: 'User registered successfully',
      token,
      user: newUser
    };
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

export const leadsApi = {
  getLeads: async (params: LeadFilterParams): Promise<LeadsResponse> => {
    const live = await isServerAvailable();
    if (live) {
      const query = new URLSearchParams({
        page: String(params.page),
        limit: String(params.limit),
        sort: params.sort,
        ...(params.status !== 'All' ? { status: params.status } : {}),
        ...(params.source !== 'All' ? { source: params.source } : {}),
        ...(params.search ? { search: params.search } : {}),
      });

      const res = await fetch(`http://localhost:5000${BASE_URL}/leads?${query.toString()}`, {
        headers: getHeaders(),
      });
      if (!res.ok) throw new Error('Failed to fetch leads');
      return res.json();
    }

    // Mock Fallback with Skip/Limit, Multi-Filter, Search & Sort
    let filtered = [...mockLeads];

    if (params.status !== 'All') {
      filtered = filtered.filter(l => l.status === params.status);
    }

    if (params.source !== 'All') {
      filtered = filtered.filter(l => l.source === params.source);
    }

    if (params.search && params.search.trim() !== '') {
      const searchLower = params.search.trim().toLowerCase();
      filtered = filtered.filter(l => 
        l.name.toLowerCase().includes(searchLower) || 
        l.email.toLowerCase().includes(searchLower)
      );
    }

    // Sorting
    filtered.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return params.sort === 'oldest' ? dateA - dateB : dateB - dateA;
    });

    // Pagination
    const totalRecords = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalRecords / params.limit));
    const page = Math.min(params.page, totalPages);
    const skip = (page - 1) * params.limit;
    const data = filtered.slice(skip, skip + params.limit);

    return {
      success: true,
      data,
      pagination: {
        totalRecords,
        currentPage: page,
        totalPages,
        limit: params.limit,
        hasNextPage: page * params.limit < totalRecords,
        hasPrevPage: page > 1
      }
    };
  },

  getLeadById: async (id: string): Promise<Lead> => {
    const live = await isServerAvailable();
    if (live) {
      const res = await fetch(`http://localhost:5000${BASE_URL}/leads/${id}`, { headers: getHeaders() });
      if (!res.ok) throw new Error('Lead not found');
      const json = await res.json();
      return json.data;
    }

    const lead = mockLeads.find(l => l._id === id || l.id === id);
    if (!lead) throw new Error('Lead not found');
    return lead;
  },

  createLead: async (payload: CreateLeadPayload): Promise<Lead> => {
    const live = await isServerAvailable();
    if (live) {
      const res = await fetch(`http://localhost:5000${BASE_URL}/leads`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to create lead');
      }
      const json = await res.json();
      return json.data;
    }

    // Mock
    const storedUserStr = localStorage.getItem('user');
    const currentUser: User = storedUserStr ? JSON.parse(storedUserStr) : mockUsers[0];

    const newLead: Lead = {
      _id: `lead_${Date.now()}`,
      id: `lead_${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      assignedTo: {
        _id: currentUser.id,
        name: currentUser.name,
        email: currentUser.email,
        role: currentUser.role
      }
    };
    mockLeads.unshift(newLead);
    saveStoredLeads(mockLeads);
    return newLead;
  },

  updateLead: async (id: string, payload: UpdateLeadPayload): Promise<Lead> => {
    const live = await isServerAvailable();
    if (live) {
      const res = await fetch(`http://localhost:5000${BASE_URL}/leads/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to update lead');
      }
      const json = await res.json();
      return json.data;
    }

    // Mock
    const index = mockLeads.findIndex(l => l._id === id || l.id === id);
    if (index === -1) throw new Error('Lead not found');

    const existing = mockLeads[index];
    let assignedObj = existing.assignedTo;
    if (payload.assignedTo) {
      const u = mockUsers.find(user => user.id === payload.assignedTo);
      if (u) {
        assignedObj = { _id: u.id, name: u.name, email: u.email, role: u.role };
      }
    }

    const updatedLead: Lead = {
      ...existing,
      ...payload,
      assignedTo: assignedObj,
      updatedAt: new Date().toISOString()
    };
    mockLeads[index] = updatedLead;
    saveStoredLeads(mockLeads);
    return updatedLead;
  },

  deleteLead: async (id: string): Promise<void> => {
    const live = await isServerAvailable();
    if (live) {
      const res = await fetch(`http://localhost:5000${BASE_URL}/leads/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to delete lead. Require Admin permission.');
      }
      return;
    }

    // Mock Role check
    const storedUserStr = localStorage.getItem('user');
    const user: User | null = storedUserStr ? JSON.parse(storedUserStr) : null;
    if (!user || user.role !== 'admin') {
      throw new Error('Forbidden: Only Admins can delete leads');
    }

    const index = mockLeads.findIndex(l => l._id === id || l.id === id);
    if (index === -1) throw new Error('Lead not found');
    mockLeads.splice(index, 1);
    saveStoredLeads(mockLeads);
  },

  exportCSV: async (params: Omit<LeadFilterParams, 'page' | 'limit'>): Promise<string> => {
    const live = await isServerAvailable();
    if (live) {
      const query = new URLSearchParams({
        sort: params.sort,
        ...(params.status !== 'All' ? { status: params.status } : {}),
        ...(params.source !== 'All' ? { source: params.source } : {}),
        ...(params.search ? { search: params.search } : {}),
      });
      const res = await fetch(`http://localhost:5000${BASE_URL}/leads/export/csv?${query.toString()}`, {
        headers: getHeaders(),
      });
      if (!res.ok) throw new Error('Failed to export CSV');
      return res.text();
    }

    // Mock CSV generation
    let filtered = [...mockLeads];
    if (params.status !== 'All') filtered = filtered.filter(l => l.status === params.status);
    if (params.source !== 'All') filtered = filtered.filter(l => l.source === params.source);
    if (params.search && params.search.trim() !== '') {
      const searchLower = params.search.trim().toLowerCase();
      filtered = filtered.filter(l => l.name.toLowerCase().includes(searchLower) || l.email.toLowerCase().includes(searchLower));
    }

    const rows = ['"ID","Name","Email","Status","Source","Assigned Rep","Notes","Created At"'];
    filtered.forEach(lead => {
      const assigned = lead.assignedTo ? lead.assignedTo.name : 'Unassigned';
      const cleanNotes = (lead.notes || '').replace(/"/g, '""');
      rows.push([
        `"${lead._id}"`,
        `"${lead.name.replace(/"/g, '""')}"`,
        `"${lead.email.replace(/"/g, '""')}"`,
        `"${lead.status}"`,
        `"${lead.source}"`,
        `"${assigned}"`,
        `"${cleanNotes}"`,
        `"${new Date(lead.createdAt).toISOString()}"`
      ].join(','));
    });

    return rows.join('\n');
  }
};
