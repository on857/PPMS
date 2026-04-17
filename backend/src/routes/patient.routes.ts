import { Router } from 'express';
import { getPatients, getPatientById, createPatient } from '../controllers/patient.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.get('/', getPatients);
router.get('/:id', getPatientById);
router.post('/', authorize(['ADMIN', 'RECEPTIONIST']), createPatient);

export default router;
