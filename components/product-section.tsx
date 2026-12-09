import { ProductBlock, ProductHero, ProductPage } from "@/components/product-page"
import ZoomImage from "@/components/zoom-image"

const sectionNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const
type SectionNumber = (typeof sectionNumbers)[number]

interface ProductSectionProps {
  id: string
  title: string
  content: Partial<Record<`nadpis${SectionNumber}` | `text${SectionNumber}`, string>>
  images: string[]
  parent?: { href: string; title: string }
}

export default function ProductSection({ id, title, content, images, parent }: ProductSectionProps) {
  const [cover, ...gallery] = images
  const sections = sectionNumbers.slice(1).map((number) => ({
    number,
    heading: content[`nadpis${number}`],
    text: content[`text${number}`],
  })).filter(({ heading, text }) => heading || text)

  return (
    <ProductPage>
      <ProductHero title={title} subtitle={content.nadpis1} parent={parent} image={cover ? { src: cover, alt: title } : undefined}>
        {content.text1 && <p className="text-lg leading-relaxed">{content.text1}</p>}
        <a href={`#${id}`} className="action action-green mt-6">Více informací</a>
      </ProductHero>
      <ProductBlock title="Podrobnosti" id={id}>
        <div className="grid gap-5 md:grid-cols-2">
          {sections.map(({ number, heading, text }) => (
            <article key={number} className="rounded-xl border border-border bg-accent p-5 sm:p-6">
              {heading && <h3 className="mb-3 text-xl font-bold">{heading}</h3>}
              {text && <p className="whitespace-pre-line leading-relaxed">{text}</p>}
            </article>
          ))}
        </div>
      </ProductBlock>
      {gallery.length > 0 && <ProductBlock title="Galerie" tinted>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((image, index) => <ZoomImage key={image} src={image} alt={`${title} – detail ${index + 1}`} fixedRatio />)}
        </div>
      </ProductBlock>}
      <ProductBlock title="Máte dotaz?">
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:vachuska@ekostat.cz?subject=${encodeURIComponent(title)}`} className="action action-green">Napište nám</a>
          <a className="action" href="tel:+420602305209">+420 602 305 209</a>
        </div>
      </ProductBlock>
    </ProductPage>
  )
}
