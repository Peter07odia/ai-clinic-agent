import {
  Stethoscope,
  Syringe,
  Baby,
  FlaskConical,
  FileText,
  Bandage,
  Video,
  ClipboardCheck,
  type LucideIcon,
} from "lucide-react"

// ─── Location Data ───────────────────────────────────────────────

export interface LocationHours {
  day: string
  open: string
  close: string
  isClosed: boolean
}

export interface ClinicLocation {
  id: string
  slug: string
  name: string
  shortName: string
  address: string
  city: string
  province: string
  postalCode: string
  phone: string
  fax?: string
  email?: string
  lat: number
  lng: number
  googleMapsUrl: string
  hours: LocationHours[]
}

export const LOCATIONS: ClinicLocation[] = [
  {
    id: "whitby",
    slug: "whitby",
    name: "Valley View Medical Centre — Whitby",
    shortName: "Whitby",
    address: "1916 Dundas Street East, Unit 6",
    city: "Whitby",
    province: "ON",
    postalCode: "L1N 2L6",
    phone: "905-493-8140",
    googleMapsUrl:
      "https://www.google.com/maps/place/1916+Dundas+St+E+Unit+6,+Whitby,+ON+L1N+2L6",
    lat: 43.8684,
    lng: -78.9226,
    hours: [
      { day: "Monday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Tuesday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Wednesday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Thursday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Friday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Saturday", open: "10:00", close: "14:00", isClosed: false },
      { day: "Sunday", open: "00:00", close: "00:00", isClosed: true },
    ],
  },
  {
    id: "oshawa",
    slug: "oshawa",
    name: "Valley View Medical Centre — Oshawa",
    shortName: "Oshawa",
    address: "991 Taunton Rd E",
    city: "Oshawa",
    province: "ON",
    postalCode: "L1K 0Z7",
    phone: "905-579-1188",
    googleMapsUrl:
      "https://www.google.com/maps/place/991+Taunton+Rd+E,+Oshawa,+ON+L1K+0Z7",
    lat: 43.9235,
    lng: -78.8312,
    hours: [
      { day: "Monday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Tuesday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Wednesday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Thursday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Friday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Saturday", open: "10:00", close: "14:00", isClosed: false },
      { day: "Sunday", open: "00:00", close: "00:00", isClosed: true },
    ],
  },
  {
    id: "courtice",
    slug: "courtice",
    name: "Valley View Medical Centre — Courtice",
    shortName: "Courtice",
    address: "1450 Highway 2, Unit 5",
    city: "Courtice",
    province: "ON",
    postalCode: "L1E 2R2",
    phone: "905-240-4477",
    googleMapsUrl:
      "https://www.google.com/maps/place/1450+Highway+2,+Courtice,+ON",
    lat: 43.8815,
    lng: -78.7642,
    hours: [
      { day: "Monday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Tuesday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Wednesday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Thursday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Friday", open: "09:00", close: "17:00", isClosed: false },
      { day: "Saturday", open: "10:00", close: "14:00", isClosed: false },
      { day: "Sunday", open: "00:00", close: "00:00", isClosed: true },
    ],
  },
]

// ─── Services ────────────────────────────────────────────────────

export interface ServiceItem {
  id: string
  slug: string
  name: string
  shortDescription: string
  fullDescription: string
  icon: LucideIcon
  category: "primary" | "preventive" | "specialized"
  sortOrder: number
}

export const SERVICES: ServiceItem[] = [
  {
    id: "walk-in",
    slug: "walk-in-care",
    name: "Walk-In Care",
    shortDescription:
      "No appointment needed. See a doctor today for non-emergency illness and injury.",
    fullDescription:
      "Our walk-in clinics are open to all patients — no referral or appointment required. We treat colds, flu, infections, minor injuries, rashes, allergies, and other acute conditions. OHIP covered.",
    icon: Stethoscope,
    category: "primary",
    sortOrder: 1,
  },
  {
    id: "family-practice",
    slug: "family-practice",
    name: "Family Practice",
    shortDescription:
      "Comprehensive ongoing care for you and your family, from newborns to seniors.",
    fullDescription:
      "Our family physicians provide longitudinal care including chronic disease management, mental health support, women's and men's health, pediatric care, and senior wellness. We are currently accepting new patients at select locations.",
    icon: ClipboardCheck,
    category: "primary",
    sortOrder: 2,
  },
  {
    id: "vaccinations",
    slug: "vaccinations",
    name: "Vaccinations & Immunizations",
    shortDescription:
      "Flu shots, travel vaccines, childhood immunizations, and COVID-19 boosters.",
    fullDescription:
      "Stay protected with our full range of vaccination services. We offer routine childhood immunizations, annual flu shots, COVID-19 boosters, travel vaccines (Hepatitis A/B, Typhoid, etc.), and workplace immunization programs.",
    icon: Syringe,
    category: "preventive",
    sortOrder: 3,
  },
  {
    id: "physicals",
    slug: "physicals",
    name: "Physicals & Medical Exams",
    shortDescription:
      "Sports physicals, employment medicals, immigration exams, and annual check-ups.",
    fullDescription:
      "Comprehensive physical examinations for sports clearance, employment requirements, immigration applications (IME designated physicians), driver's medical exams, and annual wellness check-ups. Some exams may not be covered by OHIP.",
    icon: FileText,
    category: "preventive",
    sortOrder: 4,
  },
  {
    id: "pediatrics",
    slug: "pediatrics",
    name: "Pediatrics",
    shortDescription:
      "Well-baby visits, childhood illness, growth monitoring, and developmental assessments.",
    fullDescription:
      "Our physicians provide compassionate pediatric care from newborn through adolescence. Services include well-baby checks, growth and developmental screening, childhood illness treatment, school and camp physicals, and adolescent health care.",
    icon: Baby,
    category: "specialized",
    sortOrder: 5,
  },
  {
    id: "lab-work",
    slug: "lab-work",
    name: "Lab Work & Diagnostics",
    shortDescription:
      "On-site blood tests, urinalysis, rapid strep and COVID testing.",
    fullDescription:
      "Convenient on-site laboratory services including complete blood count (CBC), metabolic panels, thyroid function, cholesterol screening, diabetes testing (HbA1c), urinalysis, rapid strep and COVID tests. Results are shared with your physician electronically.",
    icon: FlaskConical,
    category: "specialized",
    sortOrder: 6,
  },
  {
    id: "minor-procedures",
    slug: "minor-procedures",
    name: "Minor Procedures",
    shortDescription:
      "Wound care, sutures, wart removal, ingrown nails, and abscess drainage.",
    fullDescription:
      "Our clinics are equipped for minor outpatient procedures including wound cleaning and suturing, wart and skin tag removal, ingrown toenail treatment, abscess incision and drainage, and ear wax removal. All procedures performed under local anesthesia.",
    icon: Bandage,
    category: "specialized",
    sortOrder: 7,
  },
  {
    id: "virtual-care",
    slug: "virtual-care",
    name: "Virtual Care",
    shortDescription:
      "See a doctor from home via secure video. Prescription renewals, follow-ups, and more.",
    fullDescription:
      "Connect with our physicians through secure video consultations. Virtual care is ideal for prescription renewals, follow-up appointments, mental health check-ins, reviewing lab results, and minor health concerns. Available to registered patients.",
    icon: Video,
    category: "primary",
    sortOrder: 8,
  },
]

// ─── Testimonials ────────────────────────────────────────────────

export interface Testimonial {
  id: string
  patientName: string
  location: string
  rating: number
  content: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    patientName: "Sarah M.",
    location: "Whitby",
    rating: 5,
    content:
      "I was seen within 15 minutes of walking in. The doctor was thorough and kind — she really listened to my concerns. This is my go-to clinic now.",
  },
  {
    id: "2",
    patientName: "David K.",
    location: "Oshawa",
    rating: 5,
    content:
      "Brought my son in for a sports physical. Quick, professional, and the staff made him feel at ease. Highly recommend for families.",
  },
  {
    id: "3",
    patientName: "Priya R.",
    location: "Courtice",
    rating: 5,
    content:
      "The virtual care option saved me a trip. I got my prescription renewed in under 10 minutes from my living room. So convenient!",
  },
  {
    id: "4",
    patientName: "James T.",
    location: "Whitby",
    rating: 4,
    content:
      "Clean facility, friendly reception, and a short wait time. The only reason it's not 5 stars is parking can be tricky during peak hours.",
  },
  {
    id: "5",
    patientName: "Linda C.",
    location: "Oshawa",
    rating: 5,
    content:
      "I've been coming here for years. The doctors know my history and I always feel well cared for. It's rare to find that level of continuity at a walk-in.",
  },
  {
    id: "6",
    patientName: "Ahmed B.",
    location: "Courtice",
    rating: 5,
    content:
      "Needed an immigration medical exam and they handled everything seamlessly. Very professional and reasonably priced.",
  },
]

// ─── Trust Badges ────────────────────────────────────────────────

export const TRUST_BADGES = [
  "Walk-ins Welcome",
  "OHIP Accepted",
  "Same-Day Care",
  "3 Locations",
  "Family Friendly",
] as const

// ─── Navigation ──────────────────────────────────────────────────

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: SERVICES.slice(0, 6).map((s) => ({
      label: s.name,
      href: `/services/${s.slug}`,
    })),
  },
  { label: "Locations", href: "/locations" },
  { label: "Virtual Care", href: "/virtual-care" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
]

// ─── Blog (placeholder data) ─────────────────────────────────────

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  publishedAt: string
  coverImage: string
  readTime: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "flu-season-tips",
    title: "Flu Season 2026: What You Need to Know",
    excerpt:
      "With flu season approaching, here are practical steps to protect yourself and your family, including when to get your flu shot.",
    category: "Prevention",
    publishedAt: "2026-02-15",
    coverImage: "/images/blog/flu-season.jpg",
    readTime: "4 min read",
  },
  {
    slug: "when-to-visit-walk-in",
    title: "Walk-In Clinic vs Emergency Room: When to Go Where",
    excerpt:
      "Not sure whether your symptoms need the ER or a walk-in visit? This guide helps you make the right call.",
    category: "Health Tips",
    publishedAt: "2026-01-28",
    coverImage: "/images/blog/walk-in-vs-er.jpg",
    readTime: "5 min read",
  },
  {
    slug: "virtual-care-guide",
    title: "Your First Virtual Care Appointment: A Complete Guide",
    excerpt:
      "Virtual care is convenient, but preparation makes it even better. Here's everything you need for a successful video visit.",
    category: "Virtual Care",
    publishedAt: "2026-01-10",
    coverImage: "/images/blog/virtual-care.jpg",
    readTime: "3 min read",
  },
]

// ─── FAQ ─────────────────────────────────────────────────────────

export interface FAQItem {
  question: string
  answer: string
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Do I need an appointment for the walk-in clinic?",
    answer:
      "No appointment is needed for walk-in visits. Simply come to any of our three locations during walk-in hours. Patients are seen on a first-come, first-served basis.",
  },
  {
    question: "Is OHIP accepted?",
    answer:
      "Yes, we accept OHIP (Ontario Health Insurance Plan) for all medically necessary services. Some services like travel vaccines, sick notes, and certain physicals may have additional fees not covered by OHIP.",
  },
  {
    question: "Are you accepting new family practice patients?",
    answer:
      "We are currently accepting new patients at select locations. Please call the clinic or use our online booking to inquire about availability with our family physicians.",
  },
  {
    question: "What should I bring to my visit?",
    answer:
      "Please bring your valid Ontario health card, a list of current medications, and any relevant medical records or referral letters. For physicals and forms, bring the required paperwork.",
  },
  {
    question: "Do you offer virtual care?",
    answer:
      "Yes, we offer secure video consultations for prescription renewals, follow-up appointments, and minor health concerns. Virtual visits are available to registered patients.",
  },
  {
    question: "What are your wait times like?",
    answer:
      "Wait times vary by location and time of day. We display estimated wait times on our website and recommend visiting during mid-morning or early afternoon for shorter waits.",
  },
  {
    question: "Can I get a prescription renewal at the walk-in?",
    answer:
      "Yes, our walk-in physicians can renew prescriptions for most medications. For controlled substances or complex medication regimens, a follow-up with your family physician may be required.",
  },
  {
    question: "Do you provide sick notes and medical forms?",
    answer:
      "Yes, we can provide sick notes, return-to-work letters, and complete various medical forms. Please note that some forms may have an associated fee as they are not covered by OHIP.",
  },
]

// ─── Helpers ─────────────────────────────────────────────────────

export function isLocationOpen(location: ClinicLocation): boolean {
  const now = new Date()
  const dayIndex = now.getDay() // 0 = Sunday
  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ]
  const todayHours = location.hours.find((h) => h.day === dayNames[dayIndex])
  if (!todayHours || todayHours.isClosed) return false

  const [openH, openM] = todayHours.open.split(":").map(Number)
  const [closeH, closeM] = todayHours.close.split(":").map(Number)
  const currentMinutes = now.getHours() * 60 + now.getMinutes()
  const openMinutes = openH * 60 + openM
  const closeMinutes = closeH * 60 + closeM

  return currentMinutes >= openMinutes && currentMinutes < closeMinutes
}

export function getTodayHours(
  location: ClinicLocation,
): LocationHours | undefined {
  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ]
  const dayIndex = new Date().getDay()
  return location.hours.find((h) => h.day === dayNames[dayIndex])
}

export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number)
  const period = h >= 12 ? "PM" : "AM"
  const hour12 = h % 12 || 12
  return `${hour12}:${m.toString().padStart(2, "0")} ${period}`
}
