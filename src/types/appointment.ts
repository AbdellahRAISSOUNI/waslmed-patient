import { ObjectId } from "mongodb";

export interface Appointment {
  _id: string;
  patientId: string | ObjectId;
  patientName: string;
  doctorId: string | ObjectId;
  doctorName: string;
  date: string | Date;
  time: string;
  duration: number;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show';
  type: 'check-up' | 'follow-up' | 'consultation' | 'procedure' | 'emergency';
  notes?: string;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}
