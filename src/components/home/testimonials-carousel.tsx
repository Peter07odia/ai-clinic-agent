"use client"

import { useState, useCallback, useEffect } from "react"
import { TESTIMONIALS } from "@/lib/constants"
import { SectionHeading } from "@/components/shared/section-heading"
import { cn } from "@/lib/utils"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel"
import { Star, Quote, MapPin } from "lucide-react"

export function TestimonialsCarousel() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  const onSelect = useCallback(() => {
    if (!api) return
    setCurrent(api.selectedScrollSnap())
  }, [api])

  useEffect(() => {
    if (!api) return
    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap())
    api.on("select", onSelect)
    return () => {
      api.off("select", onSelect)
    }
  }, [api, onSelect])

  return (
    <section
      className="relative overflow-hidden bg-muted/50 py-16 md:py-24"
      aria-labelledby="testimonials-heading"
    >
      {/* Decorative background quote */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <Quote className="size-64 text-primary/[0.07] md:size-80" />
      </div>

      <div className="container relative mx-auto px-4">
        <SectionHeading
          title="What Our Patients Say"
          subtitle="Real experiences from the community we serve"
        />

        <div className="mx-auto max-w-5xl px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            setApi={setApi}
            aria-label="Patient testimonials"
          >
            <CarouselContent>
              {TESTIMONIALS.map((testimonial) => (
                <CarouselItem
                  key={testimonial.id}
                  className="basis-full md:basis-1/2 lg:basis-1/3"
                >
                  <div className="h-full rounded-2xl border-l-[3px] border-l-primary bg-card p-6 shadow-md ring-1 ring-foreground/5">
                    {/* Star rating */}
                    <div
                      className="mb-4 flex gap-0.5"
                      role="img"
                      aria-label={`${testimonial.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "size-4",
                            i < testimonial.rating
                              ? "fill-amber-400 text-amber-400"
                              : "fill-muted text-muted"
                          )}
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="mb-6 flex-1">
                      <p className="text-base leading-relaxed text-foreground/80 italic">
                        &ldquo;{testimonial.content}&rdquo;
                      </p>
                    </blockquote>

                    {/* Attribution */}
                    <div className="flex items-center gap-3 border-t border-border/50 pt-4">
                      <div
                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
                        aria-hidden="true"
                      >
                        {testimonial.patientName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {testimonial.patientName}
                        </p>
                        <p className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="size-3" aria-hidden="true" />
                          {testimonial.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>

          {/* Dot indicators */}
          {count > 0 && (
            <div
              className="mt-8 flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Testimonial slides"
            >
              {Array.from({ length: count }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Go to slide ${i + 1}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === current
                      ? "w-6 bg-primary"
                      : "w-2 bg-primary/25 hover:bg-primary/40"
                  )}
                  onClick={() => api?.scrollTo(i)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Section stat */}
        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star
              className="size-4 fill-amber-400 text-amber-400"
              aria-hidden="true"
            />
            <span className="font-semibold text-foreground">4.9/5</span>
            <span>Average Rating</span>
          </div>
          <span aria-hidden="true" className="text-border">
            |
          </span>
          <span>
            <span className="font-semibold text-foreground">500+</span> Reviews
          </span>
        </div>
      </div>
    </section>
  )
}
