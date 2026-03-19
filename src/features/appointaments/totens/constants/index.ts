export const DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
export const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export const DEPARTMENTS = [
  "Cardiologia",
  "Ortopedia",
  "Pediatria",
  "Neurologia",
  "Dermatologia",
  "Ginecologia",
  "Oftalmologia",
  "Urgência",
];


export const APPT_TYPES = [
  "Consulta",
  "Exame"
];
export const TIMES = Array.from({ length: 27 }, (_, i) => {
  const h = Math.floor(i / 2) + 7;
  const m = i % 2 === 0 ? "00" : "30";
  return `${String(h).padStart(2, "0")}:${m}`;
});
