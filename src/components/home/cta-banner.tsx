import Image from "next/image"

import { RevealGroup } from "@/components/motion/reveal-group"

const WHY_CHOOSE_SECTIONS = [
  {
    title: "Comprehensive & Personalized Healthcare",
    body: "Every patient is unique, and so is their healthcare journey. We take the time to listen, assess, and tailor our services to meet your specific medical needs. Whether you're here for preventive care, chronic disease management, urgent medical concerns, or specialist referrals, our team is committed to delivering personalized treatment plans designed to support your long-term wellness.",
    bullets: [
      "Routine check-ups & preventive care for early detection and proactive care.",
      "Chronic disease management support for diabetes, hypertension, and other long-term conditions.",
      "Specialist referrals for advanced care when you need the next step.",
      "Emergency & walk-in services for immediate concerns.",
    ],
  },
  {
    title: "Advanced Technology for Accurate & Efficient Care",
    body: "We invest in modern medical technology to support precise diagnostics, faster treatment, and better patient outcomes. Our clinic environment is built to keep care organized, efficient, and easy to navigate from visit to follow-up.",
    bullets: [
      "State-of-the-art diagnostic equipment for accurate assessments.",
      "Electronic medical records for streamlined patient history tracking.",
      "Modern examination rooms and efficient clinic workflows.",
    ],
  },
  {
    title: "A Patient-Centered Approach",
    body: "We understand that healthcare can sometimes feel overwhelming. That's why we prioritize clear communication, compassionate support, and a stress-free experience from the moment you walk in. Our multilingual staff is here to ensure that every patient feels heard, valued, and cared for.",
    bullets: [
      "Multilingual team support for diverse communities.",
      "Friendly and welcoming staff dedicated to making your experience smooth.",
      "A comfortable and modern clinic environment designed with patients in mind.",
    ],
  },
  {
    title: "Pharmacy Convenience",
    body: "Healthcare should be simple and accessible. Our partner pharmacies make it easier to move from assessment to medication support without unnecessary extra trips or delays.",
    bullets: [
      "Convenient access to prescribed medications near your clinic visit.",
      "Professional guidance from trusted pharmacy teams.",
      "Quick refill support for ongoing medication needs.",
    ],
  },
  {
    title: "Commitment to Your Family's Health",
    body: "From newborns to seniors, we offer comprehensive family medicine services to help every member of your household receive the care they need. Our physicians, nurses, and healthcare professionals are here to provide dependable care across every stage of life.",
    bullets: [
      "Pediatric care to help keep little ones healthy.",
      "Women's health services, including routine exams and prenatal support.",
      "Care for older adults with dignity and independence.",
    ],
  },
  {
    title: "Convenient & Accessible Location",
    body: "We believe quality healthcare should be accessible to everyone. Our Peterborough clinics make it easier for patients to receive the care they need without long wait times or unnecessary travel.",
    bullets: [
      "Ample parking and wheelchair accessibility.",
      "Flexible appointment scheduling and walk-in availability.",
      "Convenient access through Lansdowne Mall and Peterborough Pharmacy.",
    ],
  },
  {
    title: "A Team That Truly Cares",
    body: "At Valleyview Medical Centre, our team is more than just healthcare providers. We are your partners in health. We are passionate about helping you live your healthiest life, and we work tirelessly to ensure that your healthcare experience is positive, seamless, and empowering.",
    bullets: [],
  },
]

export function CtaBanner() {
  return (
    <section className="bg-slate-300/90 py-14 md:py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-white p-5 shadow-[0_24px_80px_rgba(15,23,42,0.10)] md:p-8">
          <div className="relative h-[190px] overflow-hidden rounded-[1.75rem] bg-slate-100 sm:h-[240px] md:h-[290px] lg:h-[330px]">
            <Image
              src="/images/sections/home-support-banner.png"
              alt="A young child receiving a gentle checkup at Valleyview Medical Centre."
              width={2752}
              height={1536}
              className="h-full w-full object-cover object-[center_30%]"
              loading="eager"
              sizes="(min-width: 1280px) 1120px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 40px)"
            />
          </div>

          <div className="mt-6">
            <div className="inline-flex rounded-full bg-sky-100 px-4 py-1.5 text-sm font-medium text-blue-600 md:text-base">
              Your health connected with care!
            </div>

            <h2 className="mt-5 text-balance text-[1.9rem] font-semibold tracking-tight text-secondary md:text-[2.75rem]">
              Why Choose Valleyview Medical?
            </h2>

            <p className="mt-5 max-w-6xl text-[0.95rem] leading-7 text-secondary/85 md:text-base md:leading-8">
              At Valleyview Medical Centre, we go beyond just treating symptoms. We
              focus on your long-term health and well-being. Our goal is to provide
              high-quality, patient-centered care in a welcoming and comfortable
              environment. With a team of dedicated medical professionals and
              state-of-the-art technology, we ensure that every visit is met with
              expertise, compassion, and efficiency.
            </p>
          </div>

          <RevealGroup className="mt-10 space-y-8 md:space-y-10">
            {WHY_CHOOSE_SECTIONS.map((section, index) => (
              <article key={section.title}>
                <h3 className="text-[1.55rem] font-semibold tracking-tight text-secondary md:text-[1.75rem]">
                  {index + 1}. {section.title}
                </h3>

                <p className="mt-4 max-w-6xl text-[0.95rem] leading-7 text-secondary/85 md:text-base md:leading-8">
                  {section.body}
                </p>

                {section.bullets.length > 0 ? (
                  <ul className="mt-5 space-y-2 text-[0.95rem] leading-7 text-secondary/90 md:text-base md:leading-8">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span className="mt-3 inline-block size-2.5 rounded-full bg-black" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
