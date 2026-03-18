"use client"

import { TESTIMONIALS } from "@/lib/constants"
import { SectionHeading } from "@/components/shared/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import { Star, MapPin } from "lucide-react"

export function TestimonialsCarousel() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="testimonials-heading">
      <div className="container mx-auto px-4">
        <SectionHeading title="What Our Patients Say" />
        <div className="mx-auto max-w-5xl px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            aria-label="Patient testimonials"
          >
            <CarouselContent>
              {TESTIMONIALS.map((testimonial) => (
                <CarouselItem
                  key={testimonial.id}
                  className="basis-full md:basis-1/3"
                >
                  <Card className="h-full">
                    <CardContent className="flex h-full flex-col gap-4">
                      {/* Star rating */}
                      <div
                        className="flex gap-0.5"
                        role="img"
                        aria-label={`${testimonial.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`size-4 ${
                              i < testimonial.rating
                                ? "fill-amber-400 text-amber-400"
                                : "fill-muted text-muted"
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      {/* Quote */}
                      <blockquote className="flex-1">
                        <p className="italic text-muted-foreground">
                          &ldquo;{testimonial.content}&rdquo;
                        </p>
                      </blockquote>

                      {/* Attribution */}
                      <div className="flex items-center gap-2 pt-2 border-t">
                        <span className="font-medium text-sm">
                          {testimonial.patientName}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="size-3" aria-hidden="true" />
                          {testimonial.location}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  )
}
