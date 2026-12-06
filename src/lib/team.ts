export interface TeamMember {
  name: string
  role: string
  bioId?: string
}

export interface TeamSection {
  title: string
  members: TeamMember[]
}

export interface LocationTeam {
  locationSlug: "lansdowne-mall" | "peterborough-pharmacy"
  locationName: string
  sections: TeamSection[]
}

export interface TeamMemberBio {
  id: string
  name: string
  role: string
  sourceUrl?: string
  paragraphs: string[]
}

export interface TeamMemberAppearance {
  locationSlug: LocationTeam["locationSlug"]
  locationName: string
  sectionTitle: string
  role: string
}

export const TEAM_MEMBER_IMAGE_FALLBACK = "/images/branding/vvm-logo.png"

export const TEAM_MEMBER_IMAGE_BY_BIO_ID: Record<string, string> = {
  "babajide-olawale-odusan": TEAM_MEMBER_IMAGE_FALLBACK,
  "henry-oghotuoma": TEAM_MEMBER_IMAGE_FALLBACK,
  "eseigbe-uwadia": "/images/team/eseigbe-uwadia.png",
}

export const TEAM_MEMBER_BIOS: TeamMemberBio[] = [
  {
    id: "eseigbe-uwadia",
    name: "Dr. Eseigbe Uwadia",
    role: "MBBS, MRCGP, CCFP | Family Physician",
    paragraphs: [
      "Dr. Eseigbe Uwadia is an experienced Family Physician with over a decade of medical practice across Nigeria and the United Kingdom. He is passionate about providing compassionate, comprehensive and patient-centred care to individuals and families at every stage of life.",
      "Dr. Uwadia completed medical school in Nigeria before moving to the United Kingdom, where he undertook specialist training in General Practice and obtained his MRCGP and Certificate of Completion of Training (CCT). He also holds Certification in the College of Family Physicians of Canada (CCFP).",
      "His broad clinical experience includes community family practice, adult and paediatric emergency medicine, urgent care, community psychiatry, care of older adults, and pre- and post-operative care. This diverse experience has given him a well-rounded approach to caring for patients with both acute concerns and ongoing or complex health needs.",
      "His clinical interests include preventive healthcare and screening, chronic disease management, mental health, care of older adults, urgent medical concerns and medication management. He strongly believes in continuity of care and shared decision-making, taking time to understand each patient's individual concerns, priorities and circumstances.",
      "Dr. Uwadia is delighted to join the Peterborough community and looks forward to caring for individuals and families from diverse backgrounds. He aims to build trusted, long-term relationships with his patients and create a welcoming environment where they feel heard, respected and involved in their care.",
      "His approach to Family Medicine is centred on a simple principle: listen carefully, treat the whole person, prevent illness where possible, and work together with patients toward better health and quality of life.",
    ],
  },
  {
    id: "babajide-olawale-odusan",
    name: "Dr. Babajide Olawale Odusan",
    role: "MB.Ch.B, MRCGP, CCFP | Family Physician",
    paragraphs: [
      "Dr. Babajide Olawale Odusan is an experienced Family Physician with a strong background in General Practice and Internal Medicine in the United Kingdom. He earned his Bachelor of Medicine and Bachelor of Surgery degree from Obafemi Awolowo University before relocating to the United Kingdom to further his postgraduate medical training and clinical career.",
      "Dr. Odusan completed his GP Specialty Training through the Durham and Tees Valley GP Specialty Training Programme, where he gained extensive multidisciplinary experience across Mental Health, Paediatrics, Emergency Medicine, and Community Family Practice. During his training and subsequent clinical work, he developed a patient-centred approach focused on evidence-based medicine, continuity of care, and preventive health management.",
      "In addition to his work in Family Medicine, Dr. Odusan has served as a Medical Registrar in the Department of Internal Medicine within the NHS, managing a broad range of acute and chronic medical conditions in hospital settings. His background in Internal Medicine has strengthened his expertise in complex patient care, chronic disease management, and collaborative multidisciplinary practice.",
      "Dr. Odusan has worked across multiple hospitals and family practice clinics throughout Northern England, providing comprehensive care to diverse patient populations. His clinical interests include preventive medicine, chronic disease management, mental health, acute care medicine, and holistic family healthcare.",
      "He is a Member of the Royal College of General Practitioners and is also a certificant of the College of Family Physicians of Canada. Dr. Odusan remains committed to delivering compassionate, high-quality, and accessible healthcare while supporting the wellbeing of individuals and families within the community.",
    ],
  },
  {
    id: "henry-oghotuoma",
    name: "Dr. Henry Oghotuoma",
    role: "MBBS, MRCGP, CCFP | Family Physician",
    paragraphs: [
      "Dr. Henry Oghotuoma, MBBS, MRCGP, CCFP, is an experienced Family Physician with a strong background in General Practice within the United Kingdom. He earned his medical degree in Nigeria before relocating to the UK to undertake postgraduate medical training and advance his clinical career.",
      "He completed his GP Specialty Training through the Durham and Tees Valley GP Specialty Training Programme, where he gained extensive multidisciplinary experience across Geriatric Medicine, Paediatrics, Emergency Medicine, and Community Family Practice. Through both his training and clinical practice, Dr. Oghotuoma has developed a patient-centred approach rooted in evidence-based medicine, continuity of care, preventive healthcare, and holistic family medicine.",
      "In addition to his work in General Practice, Dr. Oghotuoma served as a Senior House Officer in Orthopaedic Surgery within the NHS. This role enhanced his expertise in acute clinical assessment, musculoskeletal medicine, postoperative management, multidisciplinary teamwork, and the care of patients with complex medical and surgical needs across both hospital and community settings.",
      "Dr. Oghotuoma has worked across several hospitals and GP practices throughout Northern England, providing comprehensive care to diverse patient populations. His clinical interests include preventive medicine, chronic disease management, paediatrics, elderly care, musculoskeletal medicine, mental health, acute care medicine, and holistic family healthcare.",
      "He is a Member of the Royal College of General Practitioners (MRCGP) and a certificant of the College of Family Physicians of Canada (CCFP). Dr. Oghotuoma remains committed to delivering compassionate, high-quality, and accessible healthcare while supporting the wellbeing of individuals and families within the community.",
    ],
  },
]

export const TEAM_LOCATIONS: LocationTeam[] = [
  {
    locationSlug: "lansdowne-mall",
    locationName: "Valleyview Medical Centre - Lansdowne Mall",
    sections: [
      {
        title: "Doctors",
        members: [
          {
            name: "Dr. Henry Oghotuoma",
            role: "MBBS, MRCGP, CCFP | Family Physician",
            bioId: "henry-oghotuoma",
          },
          {
            name: "Dr. Eseigbe Uwadia",
            role: "MBBS, MRCGP, CCFP | Family Physician",
            bioId: "eseigbe-uwadia",
          },
        ],
      },
      {
        title: "Management",
        members: [{ name: "Musab Waseem", role: "Clinic Manager" }],
      },
      {
        title: "Administrative Staff",
        members: [{ name: "Jaspreet Kaur", role: "Clinic Coordinator" }],
      },
    ],
  },
  {
    locationSlug: "peterborough-pharmacy",
    locationName: "Valleyview Medical Centre - Peterborough Pharmacy",
    sections: [
      {
        title: "Doctors",
        members: [
          {
            name: "Dr. Babajide Olawale Odusan",
            role: "MB.Ch.B, MRCGP, CCFP | Family Physician",
            bioId: "babajide-olawale-odusan",
          },
        ],
      },
      {
        title: "Management",
        members: [{ name: "Musab Waseem", role: "Clinic Manager" }],
      },
      {
        title: "Administrative Staff",
        members: [{ name: "Jaspreet Kaur", role: "Clinic Coordinator" }],
      },
    ],
  },
]

export function getTeamBio(id?: string) {
  if (!id) return undefined
  return TEAM_MEMBER_BIOS.find((bio) => bio.id === id)
}

export function getTeamMemberImageSrc(id?: string) {
  if (!id) return TEAM_MEMBER_IMAGE_FALLBACK
  return TEAM_MEMBER_IMAGE_BY_BIO_ID[id] ?? TEAM_MEMBER_IMAGE_FALLBACK
}

export function isTeamLogoImage(src: string) {
  return (
    src === TEAM_MEMBER_IMAGE_FALLBACK || src.includes("valley-view-logo")
  )
}

export function getTeamMemberAppearances(id: string): TeamMemberAppearance[] {
  return TEAM_LOCATIONS.flatMap((team) =>
    team.sections.flatMap((section) =>
      section.members
        .filter((member) => member.bioId === id)
        .map((member) => ({
          locationSlug: team.locationSlug,
          locationName: team.locationName,
          sectionTitle: section.title,
          role: member.role,
        }))
    )
  )
}
