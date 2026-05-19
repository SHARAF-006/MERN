import { Request, Response, NextFunction } from 'express';
import Lead, { ILead, LeadStatus, LeadSource } from '../models/Lead';
import { AuthenticatedRequest } from '../middleware/auth';

// Create Lead
export const createLead = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { name, email, status, source, notes } = req.body;

    if (!name || !email || !source) {
      res.status(400).json({ success: false, message: 'Name, email, and source are required' });
      return;
    }

    const lead = await Lead.create({
      name,
      email,
      status: status || 'New',
      source,
      notes: notes || '',
      assignedTo: req.user?._id
    });

    res.status(201).json({
      success: true,
      message: 'Lead created successfully',
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

// Get Leads with Filtering, Search, Pagination, Sorting
export const getLeads = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { page = '1', limit = '10', status, source, search, sort = 'latest' } = req.query;

    const pageNum = parseInt(page as string, 10) || 1;
    const limitNum = parseInt(limit as string, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    // Build Query Filter
    const query: any = {};

    if (status && status !== 'All') {
      query.status = status;
    }

    if (source && source !== 'All') {
      query.source = source;
    }

    if (search && (search as string).trim() !== '') {
      const searchRegex = new RegExp((search as string).trim(), 'i');
      query.$or = [
        { name: searchRegex },
        { email: searchRegex }
      ];
    }

    // Determine Sort Order
    const sortOption: any = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };

    // Execute queries
    const totalRecords = await Lead.countDocuments(query);
    const leads = await Lead.find(query)
      .populate('assignedTo', 'name email role')
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      data: leads,
      pagination: {
        totalRecords,
        currentPage: pageNum,
        totalPages: Math.ceil(totalRecords / limitNum),
        limit: limitNum,
        hasNextPage: pageNum * limitNum < totalRecords,
        hasPrevPage: pageNum > 1
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Lead Details
export const getLeadById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const lead = await Lead.findById(id).populate('assignedTo', 'name email role');

    if (!lead) {
      res.status(404).json({ success: false, message: 'Lead not found' });
      return;
    }

    res.status(200).json({
      success: true,
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

// Update Lead
export const updateLead = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, email, status, source, notes, assignedTo } = req.body;

    let lead = await Lead.findById(id);
    if (!lead) {
      res.status(404).json({ success: false, message: 'Lead not found' });
      return;
    }

    // Role check: Admin can update anything. Sales rep can update, but if restricted we can add rules.
    lead = await Lead.findByIdAndUpdate(
      id,
      {
        name: name || lead.name,
        email: email || lead.email,
        status: status || lead.status,
        source: source || lead.source,
        notes: notes !== undefined ? notes : lead.notes,
        assignedTo: assignedTo || lead.assignedTo
      },
      { new: true, runValidators: true }
    ).populate('assignedTo', 'name email role');

    res.status(200).json({
      success: true,
      message: 'Lead updated successfully',
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

// Delete Lead
export const deleteLead = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const lead = await Lead.findById(id);

    if (!lead) {
      res.status(404).json({ success: false, message: 'Lead not found' });
      return;
    }

    // Only Admin or assigned rep can delete
    if (req.user?.role !== 'admin') {
      res.status(403).json({ success: false, message: 'Forbidden: Only Admins can delete leads' });
      return;
    }

    await Lead.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Lead deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Export Leads CSV
export const exportLeadsCSV = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { status, source, search, sort = 'latest' } = req.query;

    const query: any = {};
    if (status && status !== 'All') query.status = status;
    if (source && source !== 'All') query.source = source;
    if (search && (search as string).trim() !== '') {
      const searchRegex = new RegExp((search as string).trim(), 'i');
      query.$or = [{ name: searchRegex }, { email: searchRegex }];
    }

    const sortOption: any = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };
    const leads = await Lead.find(query).sort(sortOption).populate('assignedTo', 'name');

    // Generate CSV Header
    const csvRows = ['"ID","Name","Email","Status","Source","Assigned Rep","Notes","Created At"'];

    leads.forEach(lead => {
      const assignedRep = lead.assignedTo ? (lead.assignedTo as any).name : 'Unassigned';
      const cleanNotes = (lead.notes || '').replace(/"/g, '""');
      const row = [
        `"${lead.id}"`,
        `"${lead.name.replace(/"/g, '""')}"`,
        `"${lead.email.replace(/"/g, '""')}"`,
        `"${lead.status}"`,
        `"${lead.source}"`,
        `"${assignedRep}"`,
        `"${cleanNotes}"`,
        `"${new Date(lead.createdAt).toISOString()}"`
      ];
      csvRows.push(row.join(','));
    });

    const csvData = csvRows.join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="leads_export.csv"');
    res.status(200).send(csvData);
  } catch (error) {
    next(error);
  }
};
