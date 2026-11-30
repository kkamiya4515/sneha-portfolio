// All editable portfolio content lives here. Leave optional fields out when unknown.

export interface Education { degree: string; school: string; institution?: string; status: string; description: string; logo?: string }
export interface Project {
  id: string; title: string; category: string; summary: string; image?: string;
  overview?: string; objectives?: string[]; role?: string; approach?: string;
  skills?: string[]; learnings?: string[]; outcomes?: string[];
  images?: string[]; documents?: { label: string; href: string }[];
}
export type CertCategory = "EY" | "LinkedIn Learning" | "Finance" | "CA Internship" | "Reports" | "Projects";
export interface Certificate {
  id: string; title: string; issuer: string; category: CertCategory;
  image?: string; pdf?: string; issueDate?: string; credentialId?: string; verifyUrl?: string; skills?: string[];
}

export const profile = {
  name: "Sneha Malhotra",
  initials: "SM",
  tagline: "Finance · Business · Entrepreneurship",
  eyebrow: "MBA Student · Entrepreneur",
  headline: "Where business meets ambition.",
  intro: "Exploring finance, business strategy, and entrepreneurship through academic learning and real-world experience.",
  portrait: "/profile/profile.jpg", // e.g. "/images/profile/sneha.jpg"
  resumePdf: "/resume/resume(2).pdf",
};

export const contact = {
  email: "snehamalhotra1702@gmail.com",
  linkedin: "https://www.linkedin.com/in/sneha-malhotra-20b516433",
  phone: "+91 8872156354",
  showPhone: false,
};

export const heroStrip = [
  { title: "MBA", sub: "Mittal School of Business" },
  { title: "Glam Nails", sub: "Business Owner" },
  { title: "Finance", sub: "Career Focus" },
];

export const about = {
  paragraphs: [
    "I’m an MBA student at Lovely Professional University with a background in Commerce and an interest in finance, business strategy, and entrepreneurship. I enjoy learning how businesses work, solving practical problems, and turning ideas into organized plans.",
    "I completed my B.Com (Hons) from PCTE College and am currently pursuing my MBA at Mittal School of Business, Lovely Professional University.",
    "Alongside my studies, I have experience running my nail business, Glam Nails. This has helped me develop practical skills in client communication, service management, and handling day-to-day business activities.",
    "I’m interested in building a career in finance and continuing to strengthen my analytical, professional, and business skills.",
  ],
  interests: [
    { title: "Finance & Business Analysis", text: "Understanding numbers, markets and how financial decisions shape businesses." },
    { title: "Business Strategy", text: "Thinking through how organisations plan, compete and grow." },
    { title: "Entrepreneurship", text: "Turning ideas into organised, customer-focused ventures." },
  ],
};

export const education: Education[] = [
  { degree: "Master of Business Administration (MBA)", school: "Mittal School of Business", institution: "Lovely Professional University", status: "Currently Pursuing", description: "Developing a broader understanding of business management, finance, strategy, and professional decision-making." },
  { degree: "Bachelor of Commerce (Honours)", school: "PCTE College", status: "Completed", description: "Built an academic foundation in commerce, accounting, finance, and business fundamentals." },
];

export const business = {
  name: "Glam Nails",
  role: "Owner & Entrepreneur",
  description: "I manage a nail service business, including client communication, appointment coordination, service delivery, and day-to-day business activities. This experience has helped me understand customer needs and the practical side of running a small business.",
  responsibilities: ["Client communication and relationship management", "Appointment scheduling and coordination", "Service delivery and customer experience", "Day-to-day business operations", "Understanding customer requirements", "Small business management"],
  learnings: ["Customer relationship management", "Time management", "Service quality", "Operational planning", "Entrepreneurial thinking", "Problem-solving"],
  images: [
  "/glam-nails/Screenshot 2026-11-30 210155.png",
  "/glam-nails/WhatsApp Image 2026-11-30 at 9.01.12 PM (1).jpeg",
  "/glam-nails/WhatsApp Image 2026-11-30 at 9.01.12 PM.jpeg",
  "/glam-nails/WhatsApp Image 2026-11-30 at 9.01.13 PM.jpeg",
],
};

export const projects: Project[] = [];

export const certificates: Certificate[] = [
  {
    id: "accounting-foundations",
    title: "Accounting Foundations",
    issuer: "LinkedIn Learning",
    category: "LinkedIn Learning",
    pdf: "/linkedin certificates/CertificateOfCompletion_Accounting Foundations.pdf",
  },
  {
    id: "business-presentations",
    title: "Creating and Giving Business Presentations",
    issuer: "LinkedIn Learning",
    category: "LinkedIn Learning",
    pdf: "/linkedin certificates/CertificateOfCompletion_Creating and Giving Business Presentations.pdf",
  },
  {
    id: "excel-advanced",
    title: "Excel: Advanced Formulas and Functions (2025)",
    issuer: "LinkedIn Learning",
    category: "LinkedIn Learning",
    pdf: "/linkedin certificates/CertificateOfCompletion_Excel Advanced Formulas and Functions 2025.pdf",
  },
  {
    id: "excel-pivottables",
    title: "Excel PivotTables for Beginners",
    issuer: "LinkedIn Learning",
    category: "LinkedIn Learning",
    pdf: "/linkedin certificates/CertificateOfCompletion_Excel PivotTables for Beginners.pdf",
  },
  {
    id: "finance-foundations",
    title: "Finance Foundations",
    issuer: "LinkedIn Learning",
    category: "LinkedIn Learning",
    pdf: "/linkedin certificates/CertificateOfCompletion_Finance Foundations.pdf",
  },
  {
    id: "financial-accounting",
    title: "Financial Accounting Foundations",
    issuer: "LinkedIn Learning",
    category: "LinkedIn Learning",
    pdf: "/linkedin certificates/CertificateOfCompletion_Financial Accounting Foundations.pdf",
  },
  {
    id: "financial-modeling",
    title: "Financial Modeling Foundations",
    issuer: "LinkedIn Learning",
    category: "LinkedIn Learning",
    pdf: "/linkedin certificates/CertificateOfCompletion_Financial Modeling Foundations.pdf",
  },
  {
    id: "public-speaking",
    title: "Public Speaking Foundations",
    issuer: "LinkedIn Learning",
    category: "LinkedIn Learning",
    pdf: "/linkedin certificates/CertificateOfCompletion_Public Speaking Foundations.pdf",
  },
  {
    id: "statistics-foundations",
    title: "Statistics Foundations 1: The Basics",
    issuer: "LinkedIn Learning",
    category: "LinkedIn Learning",
    pdf: "/linkedin certificates/CertificateOfCompletion_Statistics Foundations 1 The Basics.pdf",
  },
    {
    id: "ey-agentic-ai",
    title: "Agentic AI",
    issuer: "EY",
    category: "EY",
    pdf: "/ey certificate/Agentic AI-certificate.pdf",
  },
  {
    id: "ey-ai-creativity",
    title: "AI Creativity",
    issuer: "EY",
    category: "EY",
    pdf: "/ey certificate/AI Creativity -certificate.pdf",
  },
  {
    id: "ey-ai-productivity",
    title: "AI for Productivity",
    issuer: "EY",
    category: "EY",
    pdf: "/ey certificate/AI for Productivity -certificate.pdf",
  },
  {
    id: "ey-ai-spreadsheets",
    title: "AI in Spreadsheets",
    issuer: "EY",
    category: "EY",
    pdf: "/ey certificate/AI in Spreadsheets -certificate.pdf",
  },
  {
    id: "ey-ai-literacy",
    title: "AI Literacy Essentials",
    issuer: "EY",
    category: "EY",
    pdf: "/ey certificate/AI Literacy Essentials-certificate.pdf",
  },
  {
    id: "ey-cybersecurity",
    title: "AI Powered Cybersecurity",
    issuer: "EY",
    category: "EY",
    pdf: "/ey certificate/AI Powered Cybersecurity -certificate.pdf",
  },
  {
    id: "ey-design-thinking",
    title: "Design Thinking & UX/UI",
    issuer: "EY",
    category: "EY",
    pdf: "/ey certificate/Design Thinking & UX_UI-certificate.pdf",
  },
  {
    id: "ey-media-literacy",
    title: "Information & Media Literacy",
    issuer: "EY",
    category: "EY",
    pdf: "/ey certificate/Information & Media Literacy-certificate.pdf",
  },
  {
    id: "ey-prompt-engineering",
    title: "Prompt Engineering for Study and Work",
    issuer: "EY",
    category: "EY",
    pdf: "/ey certificate/Prompt Engineering for Study and Work-certificate.pdf",
  },
  {
    id: "ca-internship",
    title: "CA Internship Certificate",
    issuer: "CA Internship",
    category: "CA Internship",
    pdf: "/ca internship/certificate.pdf",
  },];
export const certCategories: ("All Credentials" | CertCategory)[] = ["All Credentials", "EY", "LinkedIn Learning", "Finance", "CA Internship", "Reports", "Projects"];

export const skills = [
  { group: "Finance & Business Interests", items: ["Financial Analysis — Developing", "Business Strategy — Developing", "Commerce Fundamentals", "Business Management"] },
  { group: "Entrepreneurial Skills", items: ["Client Communication", "Customer Relationship Management", "Appointment Coordination", "Service Management", "Small Business Operations"] },
  { group: "Professional Skills", items: ["Communication", "Time Management", "Problem-Solving", "Organization", "Adaptability"] },
];

export const vision = {
  text: "My goal is to build a meaningful career in finance while continuing to develop my analytical abilities, business understanding, and professional skills. I believe that combining academic knowledge with practical entrepreneurial experience creates a stronger foundation for solving real-world business challenges.",
  interests: ["Finance", "Business Strategy", "Entrepreneurship"],
};

export const nav = [
  { id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "education", label: "Education" },
  { id: "experience", label: "Experience" }, { id: "credentials", label: "Credentials" }, { id: "contact", label: "Contact" },
];
