// "use client";
// import {AppointmentInfo,BloodType,Gender,PatientInfo} from "@/features/appointaments/totens/types/index"
// import { useState } from "react";
  
// const [patient, setPatient] = useState<PatientInfo>({
//     fullName: "", birthDate: "", gender: "", phone: "",
//     email: "", idNumber: "", bloodType: "", allergies: "",
//     emergencyContact: "", emergencyPhone: "",
//   });

//   const [appt, setAppt] = useState<AppointmentInfo>({
//     department: "", doctor: "", date: "", startTime: "09:00",
//     endTime: "10:00", type: "", notes: "", allDay: false,
//   });

//   const [submitted, setSubmitted] = useState(false);
//   const [activeSection, setActiveSection] = useState<"patient" | "appointment">("patient");

//   const setP = (k: keyof PatientInfo) => (v: string) =>
//     setPatient(prev => ({ ...prev, [k]: v }));
//   const setA = (k: keyof AppointmentInfo) => (v: string | boolean) =>
//     setAppt(prev => ({ ...prev, [k]: v }));

//    const reset = () => {
//     setPatient(INITIAL_PATIENT);
//     setAppt(INITIAL_APPT);
//     setSubmitted(false);
//     setActiveSection("patient");
//   };

//  export  { patient, appt, submitted, activeSection, setP, setA, setSubmitted, reset };
"use client";

import { useState } from "react";
import { AppointmentInfo, PatientInfo } from "@/features/appointaments/totens/types/index";

// ─── Valores iniciais ─────────────────────────────────────────────────────────
const INITIAL_PATIENT: PatientInfo = {
  fullName: "", birthDate: "", gender: "", phone: "",
  email: "", idNumber: "", bloodType: "", allergies: "",
  emergencyContact: "", emergencyPhone: "",
};

const INITIAL_APPT: AppointmentInfo = {
  department: "", doctor: "", date: "", startTime: "09:00",
  endTime: "10:00", type: "", notes: "", allDay: false,
};

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useAppointmentForm() {
  const [patient, setPatient] = useState<PatientInfo>(INITIAL_PATIENT);
  const [appt, setAppt] = useState<AppointmentInfo>(INITIAL_APPT);
  const [submitted, setSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState<"patient" | "appointment">("patient");

  const setP = (k: keyof PatientInfo) => (v: string) =>
    setPatient(prev => ({ ...prev, [k]: v }));

  const setA = (k: keyof AppointmentInfo) => (v: string | boolean) =>
    setAppt(prev => ({ ...prev, [k]: v }));

  const reset = () => {
    setPatient(INITIAL_PATIENT);
    setAppt(INITIAL_APPT);
    setSubmitted(false);
    setActiveSection("patient");
  };

  return { patient, appt, submitted, activeSection, setActiveSection, setP, setA, setSubmitted, reset };
}