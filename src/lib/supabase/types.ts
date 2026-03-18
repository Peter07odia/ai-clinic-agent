export interface DbLocation {
  id: string
  slug: string
  name: string
  address: string
  city: string
  province: string
  postal_code: string
  phone: string
  fax: string | null
  email: string | null
  lat: number
  lng: number
  google_maps_url: string
  created_at: string
}

export interface DbLocationHours {
  id: string
  location_id: string
  day_of_week: number
  open_time: string
  close_time: string
  is_closed: boolean
}

export interface DbService {
  id: string
  slug: string
  name: string
  short_description: string
  full_description: string
  icon_name: string
  category: string
  sort_order: number
}

export interface DbWaitTime {
  id: string
  location_id: string
  estimated_minutes: number
  patients_in_queue: number
  updated_at: string
}

export interface DbAppointment {
  id: string
  location_id: string
  service_id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  date_of_birth: string
  health_card_number: string | null
  preferred_date: string
  time_slot: string
  reason: string | null
  is_new_patient: boolean
  status: "pending" | "confirmed" | "cancelled" | "completed"
  confirmation_code: string
  created_at: string
}

export interface DbBlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  cover_image: string | null
  category: string
  tags: string[]
  published_at: string
  created_at: string
}

export interface DbTestimonial {
  id: string
  patient_name: string
  location_id: string
  rating: number
  content: string
  is_featured: boolean
  is_approved: boolean
  created_at: string
}
