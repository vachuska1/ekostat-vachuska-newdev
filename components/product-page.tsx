import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Download } from "lucide-react"
import Footer from "@/components/footer"
import ZoomImage from "@/components/zoom-image"
import { siteUrl } from "@/lib/products"

export function productMetadata(title: string, description: string, path: string, image: string, alt: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: siteUrl + path },
    openGraph: {
      type: "website", locale: "cs_CZ", siteName: "EKOSTAT a.s.", title, description, url: siteUrl + path,
      images: [{ url: siteUrl + image, alt }],
    },
  }
}

export function ProductPage({ children }: { children: ReactNode }) {
  return <><main>{children}</main><Footer /></>
}

type ProductHeroProps = {
  title: string
  subtitle?: string
  image?: { src: string; alt: string; fixedRatio?: boolean }
  parent?: { href: string; title: string }
  children?: ReactNode
}

export function ProductHero({
  title, subtitle, image, children,
  parent = { href: "/#vyrobky", title: "Výrobky a technologie" },
}: ProductHeroProps) {
  return (
    <section className="bg-accent">
      <div className={`mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:gap-x-14 lg:gap-y-4 lg:px-8 lg:py-20 ${image ? "lg:grid-cols-2" : ""}`}>
        <div className="max-w-3xl lg:col-start-1 lg:row-start-1 lg:self-end">
          <a href={parent.href} className="mb-5 inline-block text-sm font-semibold text-primary underline underline-offset-4">{parent.title}</a>
          <h1 className="text-4xl font-bold tracking-tight text-balance text-foreground sm:text-5xl xl:text-6xl">{title}</h1>
          {subtitle && <p className="mt-5 text-xl font-medium text-primary sm:text-2xl">{subtitle}</p>}
        </div>
        {image && <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <ZoomImage {...image} eager />
        </div>}
        {children && <div className="max-w-3xl lg:col-start-1 lg:row-start-2 lg:self-start">{children}</div>}
      </div>
    </section>
  )
}

export function ProductBlock({ title, tinted = false, id, children }: { title: string; tinted?: boolean; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-20 ${tinted ? "bg-accent" : "bg-background"}`}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 className="section-title mb-7 text-balance">{title}</h2>
        {children}
      </div>
    </section>
  )
}

export function DownloadLinks({ documents }: { documents: { href: string; title: string }[] }) {
  return <ul className="grid gap-3 md:grid-cols-3">{documents.map(({ href, title }) => (
    <li key={href}><a className="flex h-full items-center gap-3 rounded-xl border border-border bg-white p-4 font-semibold text-primary hover:underline" href={href} download><Download size={20} className="shrink-0" aria-hidden="true" />{title}</a></li>
  ))}</ul>
}
