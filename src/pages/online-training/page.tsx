import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, AnimatePresence } from "motion/react";
import {
  GraduationCap,
  Clock,
  ChevronRight,
  Search,
  Award,
  BookOpen,
  ShieldCheck,
  Play,
  CreditCard,
  LogIn,
  Filter,
  X,
  CheckCircle,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { cn } from "@/lib/utils.ts";

function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const dirMap = { up: { y: 30, x: 0 }, left: { y: 0, x: -30 }, right: { y: 0, x: 30 }, none: { y: 0, x: 0 } };
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...dirMap[direction] }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type Accreditation = "CPD" | "IOSH" | "IIRSM" | "Gatehouse Awards" | "Institute of Hospitality" | "Ofsted";
type Category = "All" | "Awareness" | "Safety" | "Mental Health" | "Care Standards" | "Clinical" | "Safeguarding" | "Wellbeing";

type Course = {
  id: string;
  title: string;
  description: string;
  accreditations: Accreditation[];
  duration: number;
  price: number;
  category: Category;
  popular?: boolean;
  mandatory?: boolean;
};

const courses: Course[] = [
  {
    id: "care-certificate",
    title: "The Care Certificate",
    description:
      "The Care Certificate is a nationally agreed set of standards that detail the learning outcomes and requirements that health and social care support workers are expected to be trained in before they can work unsupervised. This comprehensive course covers all 15 standards of the Care Certificate.",
    accreditations: ["CPD"],
    duration: 990,
    price: 30,
    category: "Care Standards",
    popular: true,
    mandatory: true,
  },
  {
    id: "health-safety-care-setting",
    title: "Health and Safety in a Care Setting",
    description:
      "Care Homes are different to other workplaces as they are homes as well as places of work. They should be places where the residents are respected, and where everyone's health and safety is managed effectively. This course discusses the legislation that applies to care homes along with developing safe systems of work.",
    accreditations: ["CPD", "IIRSM"],
    duration: 80,
    price: 25,
    category: "Safety",
    popular: true,
    mandatory: true,
  },
  {
    id: "infection-control",
    title: "Infection Control",
    description:
      "This course will start by defining infection prevention and control and explaining the impact of good and bad infection control. It then goes into detail about the legislation that applies to infection control, the different types of microorganisms, how bacteria are transmitted, the chain of infection, and much more.",
    accreditations: ["CPD", "IIRSM"],
    duration: 60,
    price: 25,
    category: "Clinical",
    popular: true,
    mandatory: true,
  },
  {
    id: "safeguarding-adults",
    title: "Safeguarding Adults",
    description:
      "This course is aimed at anyone who has a duty of care for, or comes into contact with, adults in need of care and support, either as a paid professional or a volunteer. You and the organisation you work for must take appropriate measures for the protection of adults in your care, while still ensuring they are supported and empowered.",
    accreditations: ["CPD"],
    duration: 75,
    price: 35,
    category: "Safeguarding",
    popular: true,
    mandatory: true,
  },
  {
    id: "safeguarding-children",
    title: "Safeguarding Children",
    description:
      "Safeguarding is a term that describes the work and processes undertaken to minimise and manage the risks involved to vulnerable children. During this training video you will hear many facts, figures and details surrounding the risk to children, the types of abuse suffered, how to recognise the signs of abuse and key safeguarding legislations put in place to minimise the abuse of children.",
    accreditations: ["CPD"],
    duration: 75,
    price: 35,
    category: "Safeguarding",
    popular: true,
    mandatory: true,
  },
  {
    id: "duty-of-care",
    title: "Duty of Care",
    description:
      "A duty of care is the requirement that all health and social care professionals, and organisations providing health and care services, must put the interests of service users first. This course will give you an introduction to the concept of duty of care, cover how duty of care affects your work, what to do if you come across a duty of care dilemma and where to go for support or advice.",
    accreditations: ["CPD"],
    duration: 50,
    price: 25,
    category: "Care Standards",
    popular: true,
    mandatory: true,
  },
  {
    id: "basic-fire-safety-care-homes",
    title: "Basic Fire Safety Awareness for Care Homes",
    description:
      "This course explains, in brief, why fires occur and what actions you must take to help prevent them starting and the actions you must take when they do. By completing this course you will be making your workplace a safer environment. This course is a variation on the Basic Fire Awareness course that contains information that is specific to employees of care and residential homes.",
    accreditations: ["IOSH", "IIRSM", "Gatehouse Awards", "CPD"],
    duration: 60,
    price: 25,
    category: "Safety",
    popular: true,
    mandatory: true,
  },
  {
    id: "autism-awareness",
    title: "Autism Awareness",
    description:
      "This course will provide you with an understanding of what autism is and how it affects a child's daily life. It will touch on some of the typical behaviors associated with it and how you can provide effective support for those with the condition. It also discusses what happens during the diagnosis process, some of the intervention methods that can help manage the condition and suggests some simple adaptations you can make to improve a child with autism's day to day life.",
    accreditations: ["CPD"],
    duration: 30,
    price: 25,
    category: "Awareness",
  },
  {
    id: "children-mental-health",
    title: "Children and Young People's Mental Health",
    description:
      "This course will cover a range of important topics related to mental health conditions that children and young people can experience including the signs of many mental health conditions including ADHD, Depression, Eating Disorders and self harm. You'll learn about symptoms and causes and the actions you can take if you suspect someone may need help. The course also discusses mental health professionals and their roles, along with parents and how they can get involved.",
    accreditations: ["CPD", "IIRSM"],
    duration: 90,
    price: 35,
    category: "Mental Health",
  },
  {
    id: "dementia-awareness",
    title: "Dementia Awareness",
    description:
      "This course is intended to give you an overview of the common types and symptoms of dementia as well as going into how it can affect the brain in different ways. It also covers strategies to use with clients with dementia and dealing with challenging behaviour. The course is intended for anyone who works with or around people that may be living with dementia.",
    accreditations: ["CPD"],
    duration: 25,
    price: 25,
    category: "Awareness",
    popular: true,
  },
  {
    id: "depression-awareness",
    title: "Depression Awareness",
    description:
      "Over 350 million people in the world are affected by depression. This online course will raise awareness of depression and how it can be recognised, diagnosed, classified and treated. It starts by looking at diagnoses before moving on to define the various types of depression, you'll also learn about other disorders. It looks at the causes, everyday factors that can affect it and how it can affect adults, teenagers and children and how you can get help.",
    accreditations: ["CPD", "IIRSM"],
    duration: 45,
    price: 35,
    category: "Mental Health",
  },
  {
    id: "diabetes-awareness",
    title: "Diabetes Awareness",
    description:
      "Diabetes is a serious lifelong health condition that occurs when the amount of glucose, or sugar, in the blood is too high. If left untreated, high blood glucose levels can cause serious health complications. This course is aimed at people working in the health and social care sector and will provide an overview of the condition, the common symptoms that might indicate someone has diabetes, methods of diagnosis, some possible treatments and common complications.",
    accreditations: ["CPD"],
    duration: 45,
    price: 25,
    category: "Awareness",
  },
  {
    id: "dignity-and-privacy",
    title: "Dignity and Privacy",
    description:
      "The course will start by defining dignity and privacy within the healthcare sector, and will explain how the two are quite often linked. It will then go on to give you a range of useful professional tips about setting up the right working relationship with your service users, and discuss some of the issues that can arise when dignity and privacy are not respected.",
    accreditations: ["CPD"],
    duration: 50,
    price: 25,
    category: "Care Standards",
  },
  {
    id: "drug-alcohol-awareness",
    title: "Drug and Alcohol Awareness",
    description:
      "This course is intended to provide you with the information you need to understand and spot the signs of drug and alcohol misuse. It covers the legal and social implications for the individual and for your company if you find out an employee is misusing drugs. This course discusses the law, different types of drugs, and policies that can be put in place to protect yourself, your business and your employees.",
    accreditations: ["CPD", "IIRSM", "Institute of Hospitality"],
    duration: 80,
    price: 35,
    category: "Awareness",
  },
  {
    id: "emergency-first-aid-irish",
    title: "Emergency First Aid at Work For Irish Audiences",
    description:
      "This Emergency aid course will highlight some of the most common situations that you might come across and the actions that you can take to help.",
    accreditations: ["IIRSM"],
    duration: 150,
    price: 35,
    category: "Clinical",
  },
  {
    id: "emergency-first-aid-refresher",
    title: "Emergency First Aid at Work - Online Annual Refresher",
    description:
      "This Emergency aid course will highlight some of the most common situations that you might come across and the actions that you can take to help. In the most serious situations a first aider's role will be to assess the scene so that accurate information can be passed to Emergency services and then to act appropriately to try and increase the patients odds of survival.",
    accreditations: ["IIRSM", "Institute of Hospitality", "CPD"],
    duration: 150,
    price: 35,
    category: "Clinical",
  },
  {
    id: "end-of-life-care",
    title: "End of Life Care",
    description:
      "End of life care should be several things, compassionate, cost effective, holistic and effective. There are usually a number of people involved in the care of people at the end of their life and it can be a difficult process to be part of. This course will provide you with information about what to expect, how to handle some of the emotions associated with this time, and working with the other professionals involved in end of life care.",
    accreditations: ["CPD"],
    duration: 25,
    price: 25,
    category: "Care Standards",
  },
  {
    id: "epilepsy-awareness",
    title: "Epilepsy Awareness",
    description:
      "This course will give you an overview of epilepsy. It lists the methods of diagnosis, what a seizure is and how the brain can be affected. It will introduce some possible seizure triggers and describe what to do when someone has a seizure. It will also discuss some of the treatments offered to people with epilepsy and provide practical advice on what you can do if you witness someone having a seizure.",
    accreditations: ["CPD"],
    duration: 30,
    price: 25,
    category: "Awareness",
  },
  {
    id: "equality-diversity",
    title: "Equality, Diversity and Discrimination",
    description:
      "In this course we're going to be discussing two topics, 'equality' and 'diversity' and how they relate to one another. Understanding this will help us to identify and address issues of unfairness and discrimination in the workplace.",
    accreditations: ["CPD"],
    duration: 70,
    price: 35,
    category: "Care Standards",
  },
  {
    id: "fire-marshal-care-homes",
    title: "Fire Marshal for Care Homes",
    description:
      "The main outcome of this training course is to provide you with the knowledge to carry out the functions of a fire marshal. Please note, this course also contains all of the content in the Basic Fire Awareness and Fire Extinguisher courses. This course is a variation on the Fire Marshal course that contains information that is specific to employees of care and residential homes.",
    accreditations: ["CPD", "Gatehouse Awards", "IIRSM"],
    duration: 220,
    price: 35,
    category: "Safety",
  },
  {
    id: "handling-information",
    title: "Handling Information in a Care Setting",
    description:
      "This course provides an introduction to the concept of handling information in care settings. At the end of the course you will understand the need for secure handling of information and you will know how to access support if you have any questions regarding access to information. The course will cover the important role confidentiality plays in developing trusting relationships.",
    accreditations: ["CPD"],
    duration: 20,
    price: 25,
    category: "Care Standards",
  },
  {
    id: "eyfs-intro",
    title: "Introduction to Early Years Foundation Stage",
    description:
      "This course aims to provide a gentle introduction to the expectations of the Early Years Foundation Stage and it can also act as a refresher for those wanting to update their knowledge. It will introduce you to some of the key documents and legislation that relate to Early Years providers, the process for registering with Ofsted and the various policies and procedures that need to be in place.",
    accreditations: ["CPD"],
    duration: 60,
    price: 25,
    category: "Care Standards",
  },
  {
    id: "safe-handling-medicines",
    title: "Introduction to the Safe Handling of Medicines",
    description:
      "This Introduction to the Safe Handling of Medicines course will start by explaining the key terminology used when handling medicines. It then goes into detail about the roles of the people involved, some of the different groups of medicines, providing different levels of support to patients, infection control, label interpretation and much more.",
    accreditations: ["CPD"],
    duration: 60,
    price: 25,
    category: "Clinical",
  },
  {
    id: "learning-disability-awareness",
    title: "Learning Disability Awareness",
    description:
      "This course will start by giving you an overview of some of the common types and causes of learning disabilities and how they affect people. It will touch on how a person centred approach to care will get the best results and look at how management must perform, and at the needs of the individual. It will also discuss overcoming the stigma attached to learning disabilities.",
    accreditations: ["CPD"],
    duration: 50,
    price: 25,
    category: "Awareness",
  },
  {
    id: "occupational-health",
    title: "Managing Occupational Health and Wellbeing",
    description:
      "This course explains the key elements, procedures and activities involved in successful Occupational Health and Safety Management in the workplace. The course show how professional Occupational Health and Safety Management benefits individuals and organisations.",
    accreditations: ["CPD"],
    duration: 90,
    price: 35,
    category: "Wellbeing",
  },
  {
    id: "mca-dols",
    title: "Mental Capacity Act and Deprivation of Liberty Safeguards (MCA and DOLS)",
    description:
      "This course describes in detail the many facets and procedures of the Mental Capacity Act. This includes who the act affects, when it applies, how to assess capacity and the procedures that can be put in place in the home or workplace to ensure best practices are followed and people are treated fairly at all times.",
    accreditations: ["CPD"],
    duration: 75,
    price: 25,
    category: "Care Standards",
  },
  {
    id: "mental-health-awareness",
    title: "Mental Health Awareness",
    description:
      "This course explains the difference between mental health and mental illness. It covers the symptoms of a number of the most common mental illnesses so you will know what to look out for or what to expect if you are working with someone with one of these conditions. As well as providing some practical advice on how you can work effectively with those affected.",
    accreditations: ["CPD"],
    duration: 25,
    price: 25,
    category: "Mental Health",
  },
  {
    id: "mental-health-first-aid",
    title: "Mental Health First Aid",
    description:
      "Mental Health First Aid teaches participants how to notice and support individuals who may be experiencing mental health issues or exhibiting the signs of substance use in a work environment. They are also taught how to connect those people with appropriate help from fellow employees, community resources or healthcare professionals.",
    accreditations: ["IIRSM", "Gatehouse Awards"],
    duration: 90,
    price: 35,
    category: "Mental Health",
    popular: true,
  },
  {
    id: "moving-handling-people",
    title: "Moving and Handling People",
    description:
      "The course outlines the dangers and legislation that applies to moving and handling people as well as showing a range of techniques and equipment that can be used. The course also highlights the importance of proper risk assessments and care plans.",
    accreditations: ["CPD"],
    duration: 150,
    price: 25,
    category: "Clinical",
  },
  {
    id: "nutrition-hydration",
    title: "Nutrition and Hydration",
    description:
      "This course will start by defining the various terms used when talking about nutrition and hydration in care environments, the basic elements of nutrition and eating a healthy balanced diet, identify the reasons why vulnerable people might suffer with dehydration and the tools you can use to identify people that are at risk of malnutrition.",
    accreditations: ["CPD"],
    duration: 65,
    price: 25,
    category: "Clinical",
  },
  {
    id: "paediatric-first-aid",
    title: "Paediatric First Aid",
    description:
      "The aim of this course is to equip you with the theoretical knowledge, skills and confidence you need to deal with paediatric first aid situations. It covers all of the key topics including: emergency planning, assessing a situation, basic Life Support, CPR, shock, fractures, bleeding and a range of other minor illness and injuries. Please contact us to arrange the required practical demonstration.",
    accreditations: ["CPD", "IIRSM"],
    duration: 115,
    price: 35,
    category: "Clinical",
  },
  {
    id: "person-centred-care",
    title: "Person-Centred Care",
    description:
      "This course will give you an understanding of person centred approaches for care and support, and how to implement a person-centred approach in an adult social care setting. It starts by explaining what we mean by person centred care and where this term originated. It then analyses the values represented by person centred care and explains why care should be tailored to each service user.",
    accreditations: ["CPD"],
    duration: 45,
    price: 25,
    category: "Care Standards",
    popular: true,
  },
  {
    id: "positive-handling-schools",
    title: "Positive Handling in Schools",
    description:
      "This course will start by looking at some examples and statistics which highlight the seriousness and extent of aggressive pupil behaviour. It will then go on to explain how you can identify the stages of aggression and provide some tips on how you could de-escalate a pupil before they lash out. It also looks at where the law stands and finally best practice if you ever do need to restrain a pupil.",
    accreditations: ["CPD"],
    duration: 100,
    price: 25,
    category: "Safeguarding",
  },
  {
    id: "prevent-duty",
    title: "Prevent Duty",
    description:
      "This course starts with an overview of the Government's Prevent strategy, and then looks at some of the reasons people become extremists. It goes on to cover the objectives of the Prevent strategy, how to base your actions on a risk based approach, what to do if you are concerned and much more.",
    accreditations: ["CPD", "IIRSM"],
    duration: 65,
    price: 35,
    category: "Safeguarding",
  },
  {
    id: "principles-communication",
    title: "Principles of Communication",
    description:
      "This course covers some of the different ways of communication, how to identify barriers to communication and how to reduce these, making sure the person you are communicating with understands what you are communicating, how to get help with communication issues and much more.",
    accreditations: ["CPD"],
    duration: 75,
    price: 25,
    category: "Care Standards",
  },
  {
    id: "sharps-awareness",
    title: "Sharps Awareness",
    description:
      "In this course you'll learn about the prevalence and different types of 'sharps litter' that can be found in the UK. It then covers the primary and secondary risks from sharps including some of the common blood borne viruses. It also covers the responsibilities of employers, the equipment needed and the effectiveness of PPE.",
    accreditations: ["IOSH", "CPD", "IIRSM"],
    duration: 55,
    price: 25,
    category: "Safety",
  },
  {
    id: "stroke-awareness",
    title: "Stroke Awareness",
    description:
      "Strokes are the fourth single leading cause of death in the UK, as well as a leading cause of disability. Being aware of the causes and symptoms will help you act fast in a situation where you suspect someone is having a stroke. This course will cover the types of strokes, the symptoms, and risk factors. It will also cover the treatment options and the longer term impact of the condition.",
    accreditations: ["CPD"],
    duration: 55,
    price: 25,
    category: "Awareness",
  },
  {
    id: "supervising-mental-health",
    title: "Supervising Mental Health at Work",
    description:
      "This course will look at supervising stress and mental health at work and show you how to create a good mental health culture in your workplace. It starts by examining the negative effects of poor mental health and considers the benefits of intervention by employers. You'll learn about the six main areas that can lead to work-related stress and discover how to recognise when individuals are at risk.",
    accreditations: ["CPD", "IIRSM"],
    duration: 25,
    price: 35,
    category: "Mental Health",
  },
  {
    id: "understanding-role-in-care",
    title: "Understanding your Role in Care",
    description:
      "This course will define social care and talk about why people choose it as a career and what its goals and objectives are. It will also cover job descriptions, person centred care, understanding code of practices and the basics of government legislation. Finally it will touch on dealing with conflicts at work.",
    accreditations: ["CPD"],
    duration: 40,
    price: 25,
    category: "Care Standards",
  },
  {
    id: "personal-development",
    title: "Your Personal Development",
    description:
      "The course will start by looking at the way standards are set, monitored and regulated for social care organisations and workers throughout the UK. It then goes on to cover the codes of practice and legislation, reflecting on your work to ensure continued improvement, communication, feedback and much more.",
    accreditations: ["CPD"],
    duration: 35,
    price: 25,
    category: "Care Standards",
  },
];

const categories: Category[] = [
  "All",
  "Awareness",
  "Safety",
  "Mental Health",
  "Care Standards",
  "Clinical",
  "Safeguarding",
  "Wellbeing",
];

const accreditationColors: Record<Accreditation, string> = {
  CPD: "bg-[#0284C7]/10 text-[#0284C7] border-[#0284C7]/20",
  IOSH: "bg-[#0D9488]/10 text-[#0D9488] border-[#0D9488]/20",
  IIRSM: "bg-[#7C3AED]/10 text-[#7C3AED] border-[#7C3AED]/20",
  "Gatehouse Awards": "bg-[#D97706]/10 text-[#D97706] border-[#D97706]/20",
  "Institute of Hospitality": "bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20",
  Ofsted: "bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20",
};

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} mins`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function CourseCard({ course, index }: { course: Course; index: number }) {
  return (
    <FadeIn delay={Math.min(index * 0.04, 0.3)}>
      <motion.div
        whileHover={{ y: -3, transition: { duration: 0.2 } }}
        className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm hover:shadow-lg hover:border-[#0284C7]/30 transition-all duration-300 flex flex-col h-full overflow-hidden group"
      >
        {/* Card top accent */}
        <div className={`h-1 w-full ${course.mandatory ? "bg-gradient-to-r from-[#DC2626] to-[#F59E0B]" : "bg-gradient-to-r from-[#0284C7] to-[#0D9488]"}`} />

        <div className="p-6 flex flex-col flex-1">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="font-bold text-[#0F172A] text-base leading-snug group-hover:text-[#0284C7] transition-colors flex-1">
              {course.title}
            </h3>
            <div className="flex flex-col gap-1 shrink-0">
              {course.mandatory && (
                <span className="flex items-center gap-1 bg-[#DC2626]/10 border border-[#DC2626]/30 text-[#DC2626] text-[10px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5">
                  Mandatory
                </span>
              )}
              {course.popular && (
                <span className="flex items-center gap-1 bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#D97706] text-[10px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5">
                  <Star className="w-2.5 h-2.5 fill-[#F59E0B] text-[#F59E0B]" />
                  Popular
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-[#64748B] text-sm leading-relaxed flex-1 mb-4 line-clamp-3">
            {course.description}
          </p>

          {/* Accreditations */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {course.accreditations.map((acc) => (
              <span
                key={acc}
                className={cn(
                  "text-[10px] font-semibold border rounded-full px-2 py-0.5 uppercase tracking-wide",
                  accreditationColors[acc]
                )}
              >
                {acc}
              </span>
            ))}
          </div>

          {/* Duration + Price */}
          <div className="flex items-center justify-between mb-5 py-3 border-t border-b border-[#F1F5F9]">
            <div className="flex items-center gap-1.5 text-[#64748B] text-sm">
              <Clock className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>{formatDuration(course.duration)}</span>
            </div>
            <div className="text-[#0F172A] font-bold text-lg">
              £{course.price.toFixed(2)}
            </div>
          </div>

          {/* CTAs */}
          <div className="grid grid-cols-3 gap-2">
            <button className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl border border-[#E2E8F0] hover:border-[#0D9488] hover:bg-[#F0FDF4] transition-all group/btn cursor-pointer">
              <Play className="w-3.5 h-3.5 text-[#0D9488]" />
              <span className="text-[10px] font-semibold text-[#0D9488] uppercase tracking-wide">Free Trial</span>
            </button>
            <button
              onClick={() => {
                window.location.href = `/online-training/checkout?courseId=${course.id}`;
              }}
              className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] border border-[#0284C7] transition-all cursor-pointer shadow-md shadow-blue-200"
            >
              <CreditCard className="w-3.5 h-3.5 text-white" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wide">Buy Now</span>
            </button>
            <button className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl border border-[#E2E8F0] hover:border-[#0284C7] hover:bg-[#EFF6FF] transition-all group/btn cursor-pointer">
              <LogIn className="w-3.5 h-3.5 text-[#0284C7]" />
              <span className="text-[10px] font-semibold text-[#0284C7] uppercase tracking-wide">Login</span>
            </button>
          </div>
        </div>
      </motion.div>
    </FadeIn>
  );
}

export default function OnlineTrainingPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = courses.filter((c) => {
    const matchesCategory = activeCategory === "All" || c.category === activeCategory;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.accreditations.some((a) => a.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="overflow-x-hidden pt-16 lg:pt-[92px]">
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-center bg-[#0F172A] overflow-hidden">
        {/* Animated bg gradients */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-[#0284C7]/15 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#0D9488]/10 rounded-full blur-[100px] translate-y-1/3" />
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        {/* Right image */}
        <div className="absolute right-0 top-0 bottom-0 w-5/12 hidden lg:block overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as const }}
            className="absolute inset-0"
          >
            <img
              src="https://images.unsplash.com/photo-1516841273335-e39b37888115?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1000&q=80"
              alt="Online healthcare training"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent" />
          </motion.div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl">
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 mb-5"
            >
              <Link to="/" className="text-white/40 hover:text-white/70 text-sm transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-white/30" />
              <span className="text-[#0284C7] text-sm">Online Training</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="inline-flex items-center gap-2 bg-[#0284C7]/20 border border-[#0284C7]/30 rounded-full px-4 py-1.5 mb-5"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#7DD3FC]" />
              <span className="text-[#7DD3FC] text-sm font-medium">
                CPD, IOSH & IIRSM Accredited Courses
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] as const }}
              className="text-4xl sm:text-5xl font-bold text-white leading-tight text-balance mb-5"
            >
              Online Healthcare{" "}
              <span className="text-[#0284C7]">Training Courses</span>{" "}
              for UK Care Professionals
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-white/70 leading-relaxed mb-8 text-lg"
            >
              Accredited by CPD, IOSH, IIRSM, Gatehouse Awards and more. Our online courses are
              designed to meet CQC standards, keep your team compliant, and advance your
              care career from anywhere in the UK.
            </motion.p>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-wrap gap-4"
            >
              {[
                { icon: BookOpen, label: `${courses.length} Courses` },
                { icon: Award, label: "Multi-Accredited" },
                { icon: ShieldCheck, label: "CQC-Compliant" },
                { icon: CheckCircle, label: "Instant Certificate" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-sm text-white/60 bg-white/5 border border-white/10 rounded-full px-3 py-1.5"
                >
                  <Icon className="w-3.5 h-3.5 text-[#0284C7]" />
                  {label}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <div className="bg-[#FFF7ED] border-b border-[#FED7AA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs text-[#9A3412] flex items-center gap-2">
          <span className="font-semibold">Note:</span>
          <span>
            Course duration is based on video content shown and is rounded off. It does not account for loading time or thinking time on questions.
            IOSH/CPD/Gatehouse Awards/IIRSM/Institute of Hospitality approved courses are owned by VideoTile Learning Ltd and distributed under licence.
          </span>
        </div>
      </div>

      {/* FILTER BAR */}
      <section className="sticky top-[57px] z-30 bg-white border-b border-[#E2E8F0] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            {/* Search */}
            <div className="relative w-full sm:max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..."
                className="pl-9 border-[#E2E8F0] bg-[#F8FAFC] focus-visible:ring-[#0284C7]"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#64748B] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category filters - desktop */}
            <div className="hidden md:flex items-center gap-1.5 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer",
                    activeCategory === cat
                      ? "bg-[#0284C7] text-white shadow-sm"
                      : "bg-[#F1F5F9] text-[#64748B] hover:bg-[#E2E8F0]"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 text-sm font-medium text-[#64748B] border border-[#E2E8F0] rounded-full px-3 py-1.5 cursor-pointer"
            >
              <Filter className="w-3.5 h-3.5" />
              Filter
            </button>
          </div>

          {/* Mobile filters dropdown */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="md:hidden overflow-hidden"
              >
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setActiveCategory(cat); setShowFilters(false); }}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer",
                        activeCategory === cat
                          ? "bg-[#0284C7] text-white"
                          : "bg-[#F1F5F9] text-[#64748B]"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* COURSE GRID */}
      <section className="py-14 bg-[#F8FAFC] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results count */}
          <div className="flex items-center justify-between mb-8">
            <div className="text-sm text-[#64748B]">
              Showing <span className="font-semibold text-[#0F172A]">{filtered.length}</span> of{" "}
              <span className="font-semibold text-[#0F172A]">{courses.length}</span> courses
              {activeCategory !== "All" && (
                <span>
                  {" "}in <span className="text-[#0284C7] font-semibold">{activeCategory}</span>
                </span>
              )}
            </div>
            {(search || activeCategory !== "All") && (
              <button
                onClick={() => { setSearch(""); setActiveCategory("All"); }}
                className="text-xs text-[#0284C7] hover:underline cursor-pointer flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Clear filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <GraduationCap className="w-12 h-12 text-[#CBD5E1] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#0F172A] mb-2">No courses found</h3>
              <p className="text-[#64748B] text-sm">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((course, i) => (
                <CourseCard key={course.id} course={course} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PAYMENT PORTAL SECTION */}
      <section className="py-16 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-10">
            <span className="inline-flex items-center gap-2 bg-[#16A34A]/10 border border-[#16A34A]/20 text-[#16A34A] text-sm font-semibold rounded-full px-4 py-1.5 mb-4">
              <CreditCard className="w-4 h-4" />
              Secure Online Payment Portal
            </span>
            <h2 className="text-3xl font-bold text-[#0F172A] mb-3">
              Ready to Enrol? Pay Securely in Minutes
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Select any course above and click <strong>Buy Now</strong> to be taken to our secure Stripe checkout. 
              Instant access after payment — no waiting, no paperwork.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10">
              {[
                { icon: CreditCard, title: "All Major Cards Accepted", desc: "Visa, Mastercard, Amex, Apple Pay & Google Pay", color: "text-[#0284C7]", bg: "bg-[#0284C7]/10" },
                { icon: ShieldCheck, title: "256-bit SSL Encrypted", desc: "Bank-grade security on every transaction via Stripe", color: "text-[#16A34A]", bg: "bg-[#16A34A]/10" },
                { icon: CheckCircle, title: "Instant Certificate", desc: "Download your CPD certificate immediately after passing", color: "text-[#D97706]", bg: "bg-[#D97706]/10" },
              ].map(({ icon: Icon, title, desc, color, bg }) => (
                <div key={title} className="flex flex-col items-center text-center p-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
                  <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-3`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <h3 className="font-bold text-[#0F172A] text-sm mb-1">{title}</h3>
                  <p className="text-[#64748B] text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="text-center">
            <p className="text-[#94A3B8] text-sm mb-4">
              Need to pay for multiple staff? Contact us for group pricing.
            </p>
            <Button asChild size="lg" className="bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold px-10 shadow-lg shadow-blue-200">
              <Link to="/contact">
                Enquire About Group Enrolment
              </Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* ACCREDITATION TRUST SECTION */}
      <section className="py-16 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-10">
            <span className="text-[#0284C7] text-sm font-semibold uppercase tracking-widest mb-2 block">
              Approved & Accredited By
            </span>
            <h2 className="text-2xl font-bold text-[#0F172A]">
              Industry-Recognised Qualifications
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="flex flex-wrap justify-center gap-4">
              {(["CPD", "IOSH", "IIRSM", "Gatehouse Awards", "Institute of Hospitality"] as Accreditation[]).map(
                (acc) => (
                  <div
                    key={acc}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2.5 rounded-xl border font-semibold text-sm",
                      accreditationColors[acc]
                    )}
                  >
                    <Award className="w-4 h-4" />
                    {acc}
                  </div>
                )
              )}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-16 bg-gradient-to-br from-[#005EB8] to-[#0284C7] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-balance">
              Need a Course Bundle or Group Training?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              We offer discounted bundles for care homes, NHS trusts, and agencies enrolling 5+ staff.
              Contact us to discuss a tailored training package.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white hover:bg-white/90 text-[#005EB8] font-bold px-8 shadow-xl"
              >
                <Link to="/contact">Enquire About Group Training</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="bg-transparent hover:bg-white/10 text-white border border-white/40 px-8"
              >
                <Link to="/consulting">Consulting Services</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
