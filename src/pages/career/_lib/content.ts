import type { LucideIcon } from "lucide-react";
import {
  Award,
  BookOpen,
  HeartHandshake,
  UserRound,
  FileText,
  Hospital,
  Route,
  GraduationCap,
  LifeBuoy,
  Briefcase,
  Compass,
  TrendingUp,
} from "lucide-react";

export const ENROL_URL = "https://goo.su/Wz9fYy";

export const CAREER_IMAGES = {
  hero: "https://hercules-cdn.com/cdn-cgi/image/w=2048,quality=85,fit=scale-down,format=auto/file_B8Mv9jm8AEoYSend9cRcT4dt",
  mentorship: "https://hercules-cdn.com/cdn-cgi/image/w=1200,quality=85,fit=scale-down,format=auto/file_VRwhjk8ioGGAdcgwnLCG9p4O",
  inspiration: "https://hercules-cdn.com/cdn-cgi/image/w=1600,quality=85,fit=scale-down,format=auto/file_e21Fj0QU51LLl2nVBwOvu0v2",
  skills: "https://hercules-cdn.com/cdn-cgi/image/w=1200,quality=85,fit=scale-down,format=auto/file_q1b6Bt7glfcOKiCZyC5EpD4v",
} as const;

export type Offering = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

export const OFFERINGS: Offering[] = [
  {
    icon: Award,
    title: "Care Certificate Training",
    desc: "Develop essential knowledge and practical understanding through training covering all 16 Care Certificate standards, designed to support individuals entering or developing within the care sector.",
  },
  {
    icon: BookOpen,
    title: "Additional Healthcare Training Courses",
    desc: "Expand your knowledge and develop valuable skills through five additional healthcare training courses, covering relevant areas of professional care and healthcare practice.",
  },
  {
    icon: HeartHandshake,
    title: "Companionship Care Training",
    desc: "Learn how to provide compassionate, person-centred companionship and emotional support to individuals who may experience loneliness, isolation or require assistance with everyday social activities.",
  },
  {
    icon: UserRound,
    title: "Personalised One-to-One Online Mentorship",
    desc: "Receive individual guidance, encouragement and professional support to help you navigate your healthcare career journey and identify suitable development opportunities.",
  },
  {
    icon: FileText,
    title: "Professional CV Writing & Interview Preparation",
    desc: "Present yourself confidently to prospective employers with professional CV support, interview preparation and practical guidance on navigating healthcare recruitment processes.",
  },
  {
    icon: Hospital,
    title: "NHS & Private Healthcare Career Guidance",
    desc: "Explore potential career opportunities across the UK healthcare sector, including guidance on navigating NHS and private healthcare recruitment pathways.",
  },
];

export const PATHWAYS_OFFERING: Offering = {
  icon: Route,
  title: "Healthcare Career Pathways",
  desc: "Discover career development opportunities across different healthcare professions and specialisations, including:",
};

export const PATHWAYS = [
  "Nursing",
  "Physiotherapy",
  "Occupational Therapy",
  "Radiography",
  "Healthcare Support Work",
  "Care and Support Work",
  "Companionship Care",
  "Other allied healthcare professions",
] as const;

export const BENEFITS: Offering[] = [
  { icon: GraduationCap, title: "Skills Development", desc: "Build relevant knowledge and understanding of healthcare and care practices." },
  { icon: LifeBuoy, title: "Personalised Support", desc: "Access mentorship and guidance throughout your development journey." },
  { icon: Briefcase, title: "Career Preparation", desc: "Strengthen your CV, interview skills and professional confidence." },
  { icon: Compass, title: "Career Direction", desc: "Explore different healthcare professions and potential career pathways." },
  { icon: TrendingUp, title: "Professional Development", desc: "Take meaningful steps towards your long-term career aspirations." },
];

export const AUDIENCES = ["School leavers", "Graduates", "Career changers", "Aspiring professionals"] as const;
