import type { AppIcon } from "@/components/icons/medical-icons"
import {
  FamilyPracticeIcon,
  LabWorkIcon,
  MinorProceduresIcon,
  PediatricsIcon,
  PhysicalsIcon,
  VaccinationsIcon,
  WalkInCareIcon,
} from "@/components/icons/medical-icons"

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
  phone?: string
  fax?: string
  email?: string
  bookingUrl?: string
  pharmacyName?: string
  pharmacyUrl?: string
  pharmacyLogoSrc?: string
  pharmacyLogoAlt?: string
  pharmacyActions?: PharmacyAction[]
  lat?: number
  lng?: number
  googleMapsUrl?: string
  isComingSoon?: boolean
  comingSoonMessage?: string
  hours: LocationHours[]
}

export interface PharmacyAction {
  label: string
  href: string
  description: string
}

export const LOCATIONS: ClinicLocation[] = [
  {
    id: "lansdowne-mall",
    slug: "lansdowne-mall",
    name: "Valleyview Medical Centre - Lansdowne Mall",
    shortName: "Lansdowne Mall",
    address: "769 Borden Ave",
    city: "Peterborough",
    province: "ON",
    postalCode: "",
    phone: "905-434-1912",
    fax: "905-595-1414",
    email: "Valleyviewmedical.css@gmail.com",
    googleMapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=769%20Borden%20Ave%2C%20Peterborough%2C%20ON",
    lat: 44.284,
    lng: -78.331,
    hours: [
      { day: "Monday", open: "", close: "", isClosed: true },
      { day: "Tuesday", open: "", close: "", isClosed: true },
      { day: "Wednesday", open: "", close: "", isClosed: true },
      { day: "Thursday", open: "", close: "", isClosed: true },
      { day: "Friday", open: "", close: "", isClosed: true },
      { day: "Saturday", open: "", close: "", isClosed: true },
      { day: "Sunday", open: "", close: "", isClosed: true },
    ],
  },
  {
    id: "peterborough-pharmacy",
    slug: "peterborough-pharmacy",
    name: "Valleyview Medical Centre - Peterborough Pharmacy",
    shortName: "Peterborough Pharmacy",
    address: "1774 Lansdowne St",
    city: "Peterborough",
    province: "ON",
    postalCode: "K9K 2A4",
    phone: "705-813-8007",
    email: "Valleyviewmedical.lss@gmail.com",
    googleMapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=1774%20Lansdowne%20St%2C%20Peterborough%2C%20ON%20K9K%202A4",
    lat: 44.281,
    lng: -78.379,
    hours: [
      { day: "Monday", open: "", close: "", isClosed: true },
      { day: "Tuesday", open: "", close: "", isClosed: true },
      { day: "Wednesday", open: "", close: "", isClosed: true },
      { day: "Thursday", open: "", close: "", isClosed: true },
      { day: "Friday", open: "", close: "", isClosed: true },
      { day: "Saturday", open: "", close: "", isClosed: true },
      { day: "Sunday", open: "", close: "", isClosed: true },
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
  icon: AppIcon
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
    icon: WalkInCareIcon,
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
    icon: FamilyPracticeIcon,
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
    icon: VaccinationsIcon,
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
    icon: PhysicalsIcon,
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
    icon: PediatricsIcon,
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
    icon: LabWorkIcon,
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
    icon: MinorProceduresIcon,
    category: "specialized",
    sortOrder: 7,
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

export const TESTIMONIALS: Testimonial[] = []

// ─── Trust Badges ────────────────────────────────────────────────

export const TRUST_BADGES = [
  "Walk-ins Welcome",
  "OHIP Accepted",
  "Same-Day Care",
  "2 Peterborough Clinics",
  "Family Practice",
  "Family Friendly",
] as const

// ─── Navigation ──────────────────────────────────────────────────

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Locations", href: "/locations" },
  { label: "Team", href: "/team" },
  {
    label: "Services",
    href: "/services",
    children: SERVICES.slice(0, 6).map((s) => ({
      label: s.name,
      href: `/services/${s.slug}`,
    })),
  },
  { label: "Contact", href: "/contact" },
]

export const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100094622814558",
    shortLabel: "f",
    iconSrc: "/images/social/facebook.svg",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/valleyviewmedical/",
    shortLabel: "i",
    iconSrc: "/images/social/instagram.svg",
  },
  {
    label: "X",
    href: "https://x.com/vmcwhitby",
    shortLabel: "x",
    iconSrc: "/images/social/x.svg",
  },
] as const

// ─── Blog (placeholder data) ─────────────────────────────────────

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  publishedAt: string
  coverImage: string
  coverImageAlt: string
  readTime: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "throat-infection-treatments",
    title: "Throat Infection Treatments and Effective Home Remedies",
    excerpt:
      "Throat infections are common, especially during seasonal changes. Whether caused by a virus, bacteria, or irritants, they can make everyday activities uncomfortable.",
    category: "Health Tips",
    publishedAt: "2025-04-10",
    coverImage: "/images/blog/throat-infection.svg",
    coverImageAlt:
      "Illustration of throat infection symptoms and home remedies.",
    readTime: "5 min read",
  },
  {
    slug: "new-registration-process",
    title: "Our New Registration Process",
    excerpt:
      "To simplify the registration process, we kindly request that you complete the form in person, as we are unable to send it via email.",
    category: "Policy Updates and Changes",
    publishedAt: "2023-10-04",
    coverImage: "/images/blog/registration-process.svg",
    coverImageAlt:
      "Illustration of a patient completing registration at a clinic.",
    readTime: "3 min read",
  },
  {
    slug: "when-to-visit-walk-in",
    title: "Walk-In Clinic vs Emergency Room: When to Go Where",
    excerpt:
      "Not sure whether your symptoms need the ER or a walk-in visit? This guide helps you make the right call.",
    category: "Health Tips",
    publishedAt: "2026-01-28",
    coverImage: "/images/blog/walk-in-vs-er.png",
    coverImageAlt:
      "Illustration comparing a walk-in clinic building and a hospital emergency department.",
    readTime: "5 min read",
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
      "No appointment is needed for walk-in visits. Please call your preferred Peterborough clinic to confirm current walk-in hours before visiting. Patients are seen on a first-come, first-served basis.",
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
    question: "What is your cancellation policy?",
    answer:
      "We kindly ask that you provide our clinic with a minimum of 24 hours' notice if you are unable to attend your appointment. Failure to attend or provide proper notice of cancellation will result in a $40 no-show fee. Three or more no-show incidents may result in dismissal at your physician's discretion.",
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

// ─── Policies ────────────────────────────────────────────────────

export interface ClinicPolicyItem {
  slug: string
  title: string
  iconKey:
    | "health-card"
    | "uninsured-services"
    | "test-results"
    | "respectful-workplace"
    | "medical-appointments"
    | "check-in"
    | "prescription-renewal"
    | "cancellation"
    | "no-show-fee"
    | "patient-responsibility"
    | "patient-rights"
  summary: string
  body: string[]
}

export const CLINIC_POLICIES: ClinicPolicyItem[] = [
  {
    slug: "health-card-policy",
    title: "Health Card Policy",
    iconKey: "health-card",
    summary:
      "Bring your valid health card to every visit. A missing or invalid card may result in uninsured-service charges until valid coverage is confirmed.",
    body: [
      "Please ensure you have your valid health card with you for every visit to Valleyview Medical Centre. Our front staff will request it during check-in.",
      "Failure to present a valid health card may result in being charged at regular OHIP rates before receiving care.",
      "Keeping your health card up to date is essential for accessing healthcare and preventing fraud.",
      "If your health card is lost, stolen, or damaged, contact the Ministry of Health and Long-Term Care information line at 1-800-664-8998.",
      "For address or name changes, visit or contact your local OHIP office.",
    ],
  },
  {
    slug: "uninsured-services",
    title: "Uninsured Services",
    iconKey: "uninsured-services",
    summary:
      "OHIP covers medically necessary care. Services outside OHIP coverage are billed as uninsured services.",
    body: [
      "The Ontario Government covers medically necessary services through the Ontario Health Insurance Plan (OHIP). Services not covered by OHIP are considered uninsured services.",
      "Examples include prescription refills by phone, drivers’ medicals and third-party examinations, missed appointments, work and school-related notes, medical forms for insurance, legal or employment purposes, photocopying, faxing, and transferring medical records.",
    ],
  },
  {
    slug: "test-results",
    title: "Test Results",
    iconKey: "test-results",
    summary:
      "Normal results are not routinely reported. Patients are contacted for abnormal results or when follow-up is needed.",
    body: [
      "Due to the high volume of test results, we do not report normal results to patients.",
      "We will contact patients for abnormal results or tests requiring a follow-up visit.",
      "If you wish to discuss test results with your physician, please schedule a follow-up appointment one to two weeks after the tests.",
      "Allow at least 48 hours for blood work results and at least 72 hours for x-rays or other investigative test results.",
    ],
  },
  {
    slug: "respectful-workplace",
    title: "Respectful Workplace",
    iconKey: "respectful-workplace",
    summary:
      "Valleyview Medical Centre maintains a zero-tolerance policy for abuse or mistreatment of staff, patients, and physicians.",
    body: [
      "We have a zero-tolerance policy for abuse, including any form of mistreatment, towards staff, patients, physicians, or anyone in our clinic.",
      "Incidents of abuse, such as intimidation, condescending language, impatience, refusal to answer questions, giving misleading information, or manipulation, will be recorded and reported.",
      "We will take appropriate action, including potential termination of patient status or employment, or involvement of authorities, based on the severity of the incident.",
    ],
  },
  {
    slug: "medical-appointments",
    title: "Medical Appointments",
    iconKey: "medical-appointments",
    summary:
      "Appointments are typically 15 minutes long, so patients should share the main reason for their visit at booking.",
    body: [
      "When booking your appointment, please inform our staff of the reason for your visit to help us plan and manage our schedule effectively.",
      "Appointments are typically 15 minutes long to accommodate all patients.",
      "Some complaints may require follow-up appointments, and your doctor will address your main concern while discussing plans for any other medical issues in future visits.",
      "Focusing on your main concern helps us manage patient flow and reduce wait times.",
    ],
  },
  {
    slug: "patient-check-in",
    title: "Patient Check-In Information",
    iconKey: "check-in",
    summary:
      "Patients may be asked to complete confidential registration forms before or during check-in, especially on a first visit.",
    body: [
      "Prior to check-in, especially for the first visit, we provide forms for patients to fill out.",
      "These forms collect information such as your name, date of birth, address, contact number, and health card details.",
      "The forms are confidential and securely shredded after the visit.",
    ],
  },
  {
    slug: "prescription-renewal",
    title: "Prescription Renewal",
    iconKey: "prescription-renewal",
    summary:
      "Medication refills should be handled during appointments. Valleyview Medical Centre does not renew prescriptions by phone or fax.",
    body: [
      "For quality care, medication refills should be addressed during your appointment.",
      "Non-emergency refill appointments should be scheduled two weeks in advance of your prescription running out.",
      "Valleyview Medical Centre has a no phone/fax prescription renewal policy and does not refill narcotics or controlled medications.",
      "We recommend contacting the providers who initially prescribed those medications for refills.",
    ],
  },
  {
    slug: "cancellation-late-arrival",
    title: "Cancellation / Late Arrival",
    iconKey: "cancellation",
    summary:
      "Patients should provide at least 24 hours’ notice for cancellations and contact the clinic promptly if running late.",
    body: [
      "If you need to cancel your appointment, please provide a minimum of 24 hours’ notice so that we can offer the slot to another patient.",
      "In case of emergencies or late arrival, please contact us as soon as possible to inform us of your situation.",
    ],
  },
  {
    slug: "no-show-fee",
    title: "No Show Fee",
    iconKey: "no-show-fee",
    summary:
      "Missed appointments without 24 hours’ notice may result in a no-show fee and repeat incidents can affect patient status.",
    body: [
      "To avoid a no-show fee, please give the clinic a minimum of 24 hours’ notice if you cannot attend your appointment.",
      "Failure to attend or provide proper notice of cancellation of scheduled appointments will result in a $40 no-show fee.",
      "Three or more no-show incidents may result in dismissal at your physician’s discretion.",
    ],
  },
  {
    slug: "patient-responsibility",
    title: "Patient Responsibility",
    iconKey: "patient-responsibility",
    summary:
      "Patients are expected to participate actively in their care, communicate clearly, and treat others respectfully.",
    body: [
      "By actively participating in your healthcare, you can help us meet your needs as a patient. We kindly request that you and your family share certain responsibilities with us to achieve our shared goals.",
      "Inform us of any concerns you may have regarding the safety or quality of your care.",
      "Be open and honest about your health history and healthcare needs, including past and current illnesses, allergies, medications and dosages, and family health history.",
      "Arrive promptly for appointments or notify us in advance, with at least 24 hours’ notice, if you need to cancel or reschedule.",
      "Treat our staff, fellow patients, and visitors with consideration and respect.",
      "Refrain from smoking on the premises.",
      "Take reasonable precautions to maintain your health, follow the advice provided by your healthcare team, and ask questions whenever you need clarification.",
    ],
  },
  {
    slug: "patient-rights",
    title: "Patient Rights",
    iconKey: "patient-rights",
    summary:
      "Patients have the right to respectful care, active participation, privacy, and access to their personal health information.",
    body: [
      "Valleyview Medical Centre provides respectful, compassionate, and non-discriminatory care aligned with patients’ values, beliefs, and safety.",
      "Patients are informed about unexpected occurrences and involved in subsequent care changes.",
      "Patients have the right to know their healthcare providers, receive clear information about diagnosis and treatment, make choices, seek second opinions, and be informed about research projects.",
      "Patients have the right to control their personal information, expect privacy and confidentiality, access their health records, request corrections, and expect that their information is handled securely.",
    ],
  },
]

export interface UninsuredServiceFee {
  service: string
  costRange: string
}

export const UNINSURED_SERVICE_FEES: UninsuredServiceFee[] = [
  { service: "Sick Note / Doctor's Letter", costRange: "$25 - $50" },
  { service: "Form Completion", costRange: "$40 - $80" },
  { service: "Driver’s Medical Exam", costRange: "$125 - $200" },
  { service: "Non-OHIP Visit", costRange: "$100 - $160" },
  { service: "TB Test", costRange: "$40 - $60" },
  { service: "TB Read", costRange: "$20 - $40" },
  { service: "Attending Physician Statement", costRange: "$50 - $150" },
  { service: "Prescription for Massage / Physio", costRange: "$30 - $50" },
  {
    service: "Chiropractic / Orthotics / Stockings Form",
    costRange: "$30 - $60",
  },
  { service: "CRA Tax Credit Form", costRange: "$45 - $85" },
  { service: "Daycare Note", costRange: "$25 - $50" },
  { service: "Long-Term Disability Form", costRange: "$100 - $150" },
  { service: "Short-Term Disability Form", costRange: "$60 - $100" },
  { service: "Disability Tax Credit Form", costRange: "$85 - $120" },
  { service: "MTO Physical & Form", costRange: "$120 - $180" },
  { service: "Immunization Form", costRange: "$25 - $50" },
  { service: "Medical Records Request", costRange: "$50 - $100" },
  { service: "Chart Copy", costRange: "$0.25 per page after 20 pages" },
  { service: "Ear Flushing (Per Side)", costRange: "$30 - $50 per side" },
  { service: "FAF Form", costRange: "$40 - $80" },
  { service: "Warts / Skin Tags (1-3)", costRange: "$10 - $30" },
  { service: "Warts / Skin Tags (4-5)", costRange: "$50 - $80" },
  { service: "No-Show Fee", costRange: "$40 - $80" },
]

// ─── Helpers ─────────────────────────────────────────────────────

export function isLocationOpen(location: ClinicLocation): boolean {
  if (!hasPublishedHours(location)) return false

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

export function hasPublishedHours(location: ClinicLocation): boolean {
  return location.hours.some(
    (hours) => !hours.isClosed && Boolean(hours.open) && Boolean(hours.close)
  )
}

export function formatLocationAddress(location: ClinicLocation): string {
  const locality = [
    location.city,
    [location.province, location.postalCode].filter(Boolean).join(" "),
  ]
    .filter(Boolean)
    .join(", ")

  return [
    location.address,
    locality,
  ]
    .filter(Boolean)
    .join(", ")
}

export function getGoogleMapsDirectionsUrl(location: ClinicLocation): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    formatLocationAddress(location)
  )}`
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
