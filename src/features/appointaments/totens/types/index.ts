export type Gender = "Masculino" | "Feminino" | "Outro" | "";
export type BloodType =
  | "A+"
  | "A-"
  | "B+"
  | "B-"
  | "AB+"
  | "AB-"
  | "O+"
  | "O-"
  | "";

export interface PatientInfo {
  fullName: string;
  birthDate: string;
  gender: Gender;
  phone: string;
  email: string;
  idNumber: string;
  bloodType: BloodType;
  allergies: string;
}

export interface AppointmentInfo {
  department: string;
  date: string;
  startTime: string;
  endTime: string;
  type: string;
  notes: string;
  allDay: boolean;
}
