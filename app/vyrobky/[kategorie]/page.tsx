import { notFound } from "next/navigation"
import { ProductBlock, ProductHero, ProductPage, productMetadata } from "@/components/product-page"
import { productLinks } from "@/lib/products"

const ekostabTechnicalSheet = "https://www.ekostabsystem.cz/TechnickeListy/Technicky_list_EKOSTAB_4-8_v1.pdf"

const categories = {
  ekostab: {
    title: "Lehké kamenivo EKOSTAB 4/8",
    subtitle: "Lehký vyrovnávací podsyp pro podlahové konstrukce",
    lead: "Kamenivo EKOSTAB se používá k vyrovnání podkladu a zakrytí rozvodů. V podlahové skladbě na něj mohou navazovat systémové desky ThermBoard.",
    image: { src: "/produkty/ekostab-4-8.webp", alt: "Lehké kamenivo EKOSTAB 4/8 ve velkoobjemových vacích" },
    technicalSheet: ekostabTechnicalSheet,
    heading: "Použití v podlahách a na plochých střechách",
    detail: "Podsyp se rozprostírá kolem instalací a vyrovnává podklad. Na plochých střechách lze kamenivo použít ke zhotovení spádové vrstvy. Přesná skladba závisí na návrhu stavby.",
    links: [productLinks.floors, productLinks.roofs, productLinks.thermboard],
  },
  "delici-pricky": {
    title: productLinks.partitions.title,
    subtitle: "Vnitřní dělicí konstrukce s deskami ThermBoard",
    lead: "Systémové desky ThermBoard lze použít při budování dělicích příček. Skladba příčky se volí podle požadavků konkrétní stavby.",
    image: { src: "/produkty/thermboard-rez.webp", alt: "Technické schéma desky ThermBoard s detailem spoje" },
    heading: "Podklady k návrhu příčky",
    detail: "Při poptávce uveďte rozměry a účel příčky a požadavky na její vlastnosti. Rozměry desek, jejich skladbu a detail spoje najdete na stránce ThermBoard.",
    links: [productLinks.thermboard, productLinks.ecowall],
  },
  "suche-podlahy": {
    title: productLinks.floors.title,
    subtitle: "Vyrovnání podkladu a systémové stavební desky",
    lead: "V suché podlaze lze využít lehký podsyp EKOSTAB k vyrovnání podkladu a zakrytí rozvodů. Na připravenou vrstvu navazují systémové desky ThermBoard.",
    image: { src: "/produkty/thermboard-podlaha.webp", alt: "Příklad podlahy s lehkým podsypem EKOSTAB a deskami ThermBoard" },
    heading: "Skladba podlahy a vytápění",
    detail: "Výsledná skladba závisí na podkladu, dostupné výšce, rozvodech a finální krytině. Pro podlahové vytápění je třeba vybrat vrstvy podle navrženého systému.",
    links: [productLinks.aggregate, productLinks.thermboard],
  },
  "ploche-strechy": {
    title: productLinks.roofs.title,
    subtitle: "Konzultace skladby a stavebních materiálů",
    lead: "Při návrhu nebo rekonstrukci ploché střechy záleží na stávající konstrukci, plánovaných vrstvách a způsobu využití střechy.",
    heading: "Co uvést v poptávce",
    detail: "Pošlete nám základní rozměry, plánované využití a dostupný řez skladbou. Podle těchto údajů můžeme projednat vhodnost materiálů pro konkrétní projekt.",
    links: [],
  },
}

type Category = (typeof categories)[keyof typeof categories]

function getCategory(slug: string): Category {
  if (!Object.hasOwn(categories, slug)) notFound()
  return categories[slug as keyof typeof categories]
}

export function generateStaticParams() {
  return Object.keys(categories).map((kategorie) => ({ kategorie }))
}

export function generateMetadata({ params }: { params: { kategorie: string } }) {
  const category = getCategory(params.kategorie)
  const image = "image" in category ? category.image : { src: "/kamenivo4.jpg", alt: "Materiály EKOSTAT" }
  return productMetadata(`${category.title} | EKOSTAT a.s.`, category.lead, `/vyrobky/${params.kategorie}`, image.src, image.alt)
}

export default function CategoryPage({ params }: { params: { kategorie: string } }) {
  const category = getCategory(params.kategorie)
  return (
    <ProductPage>
      <ProductHero title={category.title} subtitle={category.subtitle} image={"image" in category ? category.image : undefined}>
        <p className="text-lg leading-relaxed">{category.lead}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:vachuska@ekostat.cz?subject=${encodeURIComponent(category.title)}`} className="action action-green">Konzultovat projekt</a>
          {"technicalSheet" in category && <a className="action" href={category.technicalSheet}>Technický list EKOSTAB 4/8 (PDF)</a>}
        </div>
      </ProductHero>
      <ProductBlock title={category.heading}>
        <p className="max-w-3xl text-lg leading-relaxed">{category.detail}</p>
        {category.links.length > 0 && <ul className="mt-6 flex flex-wrap gap-3">
          {category.links.map(({ href, title }) => <li key={href}><a className="action" href={href}>{title}</a></li>)}
        </ul>}
      </ProductBlock>
    </ProductPage>
  )
}
