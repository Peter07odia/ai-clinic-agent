interface PageHeroProps {
  title: string
  description?: string
  children?: React.ReactNode
}

export function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-br from-primary/5 via-background to-muted py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {description}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  )
}
