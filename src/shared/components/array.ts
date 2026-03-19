import {
  Home,
  Users,
  Phone,
  Activity,
  User2,
  Bone,
  Ribbon,
  Eye,
  Zap,
  Brain,
  Heart,
  Headphones,
  Droplet,
  Hospital,
  Sparkles,
  Angry,
  CalendarPlus,
  ClipboardList,
  UserCircle,
  Bookmark,
  UserRound
} from "lucide-react";
import Calendar from "../../../public/Icons/calendar.gif";
import Brands from "@/assets/brands.png"
import Cuba from "@/assets/cuba.png"
import Fdc from "@/assets/fdc.png"
import Minsa from "@/assets/minsa.png"
import China from "@/assets/china.png"
import Mint from "@/assets/mint.png"
import Insignia from "@/assets/insignia.png"
import Reception from "../../../public/Icons/reception.png";
import Recover from "../../../public/Icons/recover.png";
import Consultation from "../../../public/Icons/consultation.png";
import { Testimonial } from "./landpage/TestimonialsComponent";

export const navItems = [
  { name: "Home", icon: Home, href: "/#home" },
  { name: "Serviços", icon: Activity, href: "/#servicos" },
  { name: "Sobre Nós", icon: Users, href: "/#sobre" },
  { name: "Contactos", icon: Phone, href: "/#contactos" },
];

export const partners = [
  { name: "FDC", logo: Fdc },
  { name: "Minsa", logo: Minsa },
  { name: "Cuba", logo: Cuba },
  { name: "Brands", logo: Brands }, 
  { name: "China", logo: China },
  { name: "Mint", logo: Mint },
  { name: "Insignia", logo: Insignia },
];

export const services = [
  {
    Icon: Hospital,
    title: "Saúde Geral",
    description:
      "Cuidados preventivos e diagnósticos abrangentes. Atendimento integral para monitorar a sua saúde e tratar patologias comuns com foco na longevidade.",
  },
  {
    Icon: User2,
    title: "Pediatria",
    description:
      "Assistência médica dedicada ao desenvolvimento infantil. Do recém-nascido à adolescência, garantindo um crescimento saudável e proteção vacinal.",
  },
  {
    Icon: Bone,
    title: "Ortopedia",
    description:
      "Especialistas em mobilidade humana. Diagnóstico e tratamento avançado de lesões ósseas, articulares e patologias do sistema musculoesquelético.",
  },
  {
    Icon: Ribbon,
    title: "Oncologia",
    description:
      "Abordagem multidisciplinar no combate ao cancro. Diagnóstico precoce e tratamentos personalizados com suporte humano e tecnologia de ponta.",
  },
  {
    Icon: Eye,
    title: "Oftalmologia",
    description:
      "Preservação da saúde ocular e correção da visão. Tratamentos cirúrgicos e clínicos para garantir que você veja o mundo com clareza.",
  },
  {
    Icon: Sparkles,
    title: "Nefrologia",
    description:
      "Prevenção e tratamento de doenças renais complexas. Especialistas em hipertensão e cuidados avançados para o bom funcionamento dos seus rins.",
  },
  {
    Icon: Zap,
    title: "Endocrinologia",
    description:
      "Equilíbrio hormonal e metabólico. Tratamento especializado para diabetes, distúrbios da tireoide e orientação nutricional baseada em evidências.",
  },
  {
    Icon: Brain,
    title: "Psicologia",
    description:
      "Apoio à saúde mental e bem-estar emocional. Psicoterapia individualizada para ajudar a superar desafios, ansiedade e promover o equilíbrio interno.",
  },
  {
    Icon: Headphones,
    title: "Otorrinolaringologia",
    description:
      "Cuidado especializado para as vias aéreas superiores. Tratamento de distúrbios da audição, respiração, equilíbrio e saúde da garganta.",
  },
  {
    Icon: Droplet,
    title: "Dermatologia",
    description:
      "Excelência no cuidado com o maior órgão do corpo. Tratamento de patologias clínicas, estética avançada e prevenção do cancro da pele.",
  },
  {
    Icon: Heart,
    title: "Cardiologia",
    description:
      "Proteção total para o seu coração. Avaliações cardiovasculares, exames de diagnóstico e prevenção de riscos para uma vida ativa e segura.",
  },
  {
    Icon: Activity, // Troquei 'Angry' por 'Activity' para Neurologia
    title: "Neurologia",
    description:
      "Diagnóstico preciso de distúrbios do sistema nervoso. Tratamento de cefaleias, distúrbios do sono e condições neurológicas complexas.",
  },
];

export const EasySteapsInf = [
  {
    Iconl: Calendar,
    title: "Agendamento Online",
    description:
      "Marque consultas rapidamente pelo sistema online, garantindo praticidade e agilidade.",
  },
  {
    Iconl: Reception,
    title: "Recepção e Triagem",
    description:
      "Atendimento inicial eficiente para orientar e priorizar seu cuidado médico.",
  },
  {
    Iconl: Consultation,
    title: "Consulta Especializada",
    description:
      "Especialistas qualificados para diagnóstico e tratamento precisos.",
  },
  {
    Iconl: Recover,
    title: "Plano de Recuperação",
    description:
      "Programas personalizados para reabilitação segura e acompanhamento contínuo.",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ana Joaquim",
    countryCode: "AO",
    stars: 5,
    quote:
      "Antes esperava horas na fila. Agora marco a minha consulta em minutos pelo telemóvel. O sistema é muito fácil de usar e recebi uma notificação de confirmação na hora.",
    highlightPhrases: ["marco a minha consulta em minutos", "fácil de usar"],
  },
  {
    id: 2,
    name: "Carlos Mbemba",
    countryCode: "AO",
    stars: 5,
    quote:
      "Como médico, consigo ver a minha agenda do dia de forma clara e organizada. Reduziu muito a confusão de marcações duplicadas que tínhamos antes.",
    highlightPhrases: ["agenda do dia", "marcações duplicadas"],
  },
  {
    id: 3,
    name: "Fernanda Lopes",
    countryCode: "AO",
    stars: 4,
    quote:
      "O meu filho precisava de uma consulta urgente de pediatria. Consegui verificar a disponibilidade e marcar tudo online sem sair de casa. Excelente serviço.",
    highlightPhrases: ["verificar a disponibilidade", "sem sair de casa"],
  },
];

export const ButtomnavItems = [
  { id: "inicio", label: "Home", icon: Home, href: "/home" },
  {
    id: "agendar",
    label: "Agendar",
    icon: CalendarPlus,
    href: "/Appointments",
  },
  { id: "consultas", label: "Consultas", icon: Bookmark, href: "/Book" },
  { id: "perfil", label: "Perfil", icon: UserRound, href: "/Profile" },
];
