import { Router } from 'express';
import { 
  createLead, 
  getLeads, 
  getLeadById, 
  updateLead, 
  deleteLead, 
  exportLeadsCSV 
} from '../controllers/leadController';
import { authenticate, authorizeRole } from '../middleware/auth';

const router = Router();

// Apply authentication middleware to all lead routes
router.use(authenticate);

// Export CSV endpoint
router.get('/export/csv', exportLeadsCSV);

// Standard CRUD endpoints
router.post('/', createLead);
router.get('/', getLeads);
router.get('/:id', getLeadById);
router.put('/:id', updateLead);

// Delete requires Admin role
router.delete('/:id', authorizeRole(['admin']), deleteLead);

export default router;
