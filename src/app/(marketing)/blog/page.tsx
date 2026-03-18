import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Calendar, Clock } from "lucide-react"

import { BLOG_POSTS } from "@/lib/constants"
import { PageHero } from "@/components/shared/page-hero"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Health Resources & Blog",
  description:
    "Health tips, wellness guides, and medical resources from Valley View Medical Centre. Stay informed about flu season, walk-in vs ER visits, virtual care, and more.",
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Health Resources & Blog"
        description="Stay informed with health tips, wellness guides, and updates from our medical team. Knowledge is a key part of preventive care."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label={`Read: ${post.title}`}
            >
              <Card className="h-full overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-primary/30">
                <div className="relative aspect-video bg-muted">
                  <div className="flex h-full items-center justify-center text-muted-foreground/40">
                    <span className="text-sm">Cover Image</span>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{post.category}</Badge>
                  </div>
                  <CardTitle className="line-clamp-2 text-lg font-semibold group-hover:text-primary transition-colors">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="size-3" aria-hidden="true" />
                      {formatDate(post.publishedAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
