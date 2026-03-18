import Link from "next/link"
import { BLOG_POSTS } from "@/lib/constants"
import { SectionHeading } from "@/components/shared/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Clock } from "lucide-react"

export function HealthResourcesPreview() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="resources-heading">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Health Resources"
          subtitle="Stay informed with our latest articles"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl"
            >
              <Card className="h-full hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                {/* Placeholder image area */}
                <div className="flex h-48 items-center justify-center bg-muted rounded-t-xl">
                  <span className="text-sm text-muted-foreground">
                    {post.category}
                  </span>
                </div>
                <CardContent className="flex flex-col gap-3">
                  <Badge variant="secondary" className="w-fit">
                    {post.category}
                  </Badge>
                  <h3 className="text-base font-semibold leading-snug group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" aria-hidden="true" />
                      {post.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-primary group-hover:gap-2 transition-all">
                      Read More
                      <ArrowRight className="size-3" aria-hidden="true" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/blog">
              View All Articles
              <ArrowRight className="size-4" aria-hidden="true" data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
