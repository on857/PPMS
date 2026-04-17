import type { Request, Response, NextFunction } from 'express';
import prisma from '../config/db.js';

export const getPatients = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const patients = await prisma.patient.findMany({
      include: { guardian: true }
    });
    res.status(200).json({ success: true, data: patients });
  } catch (error) {
    next(error);
  }
};

export const getPatientById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const patient = await prisma.patient.findUnique({
      where: { id: req.params.id },
      include: { guardian: true, visits: true, vaccinations: true }
    });
    if (!patient) return res.status(404).json({ success: false, message: 'Patient not found' });
    res.status(200).json({ success: true, data: patient });
  } catch (error) {
    next(error);
  }
};

export const createPatient = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { firstName, lastName, dateOfBirth, gender, bloodGroup, guardianId } = req.body;
    const patient = await prisma.patient.create({
      data: { firstName, lastName, dateOfBirth: new Date(dateOfBirth), gender, bloodGroup, guardianId }
    });
    res.status(201).json({ success: true, data: patient });
  } catch (error) {
    next(error);
  }
};
