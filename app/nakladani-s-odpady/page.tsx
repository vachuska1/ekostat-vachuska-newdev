import { ArrowUpRight } from "lucide-react"
import RampPresentation from "@/components/ramp-presentation"
import { ProductBlock, ProductHero, ProductPage, productMetadata } from "@/components/product-page"

export const metadata = productMetadata(
  "Nakládání s odpady a variabilní rampy | EKOSTAT a.s.",
  "Modulární betonová rampa pro sběrný dvůr. Návrh dispozice, kontejnerová stání, možnosti rozšíření a poptávka.",
  "/nakladani-s-odpady", "/produkty/rampa-celek.webp", "Variabilní modulární rampa pro kontejnery",
)

const otherSolutions = [
  { title: "Chytré kontejnery", slug: "chytre-kontejnery", image: "/smart1.png", description: "Sledování naplnění a plánování svozu." },
  { title: "Mobilní kontejnery", slug: "mobilni-kontejnery", image: "/Mobil1.jpg", description: "Flexibilní sběr směsného i tříděného odpadu." },
  { title: "Osvětové hlásiče", slug: "osvetove-hlasice", image: "/Hlasic1.png", description: "Informace a osvěta pro veřejná místa." },
]

export default function NakladaniSOdpadyPage() {
  return (
    <ProductPage>
      <ProductHero title="Nakládání s odpady" subtitle="Variabilní modulární rampy pro sběrné dvory"
        image={{ src: "/produkty/rampa-celek.webp", alt: "Variabilní modulární rampa s kontejnerovými stáními" }}>
        <p className="leading-relaxed">Společnost EKOSTAT a.s. se v oblasti nakládání s odpady specializuje na variabilní modulární rampy pro sběrné dvory a specializované firmy zabývající se zpracováním odpadů. Modulární konstrukce usnadňuje a zrychluje třídění i manipulaci s odpady.</p>
        <p className="mt-4 leading-relaxed">Modulární provedení umožňuje přizpůsobit uspořádání ramp konkrétnímu prostoru a potřebám provozovatele. Pomáháme tak zjednodušit každodenní provoz sběrných dvorů a usnadnit občanům i firmám odevzdávání vytříděných odpadů.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="action action-green" href="#variabilni-rampy">Prohlédnout rampy</a>
          <a className="action" href="#dalsi-reseni">Další řešení</a>
        </div>
      </ProductHero>
      <RampPresentation />
      <ProductBlock title="Další řešení pro nakládání s odpady" id="dalsi-reseni" tinted>
        <div className="products-grid">
          {otherSolutions.map(({ title, slug, image, description }) => (
            <article key={slug} className="product-card overflow-hidden rounded-xl">
              <img src={image} alt={title} loading="lazy" decoding="async" className="bg-white !object-contain" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
                <a aria-label={`Prohlédnout řešení – ${title}`} href={`/nakladani-s-odpady/${slug}`}>Prohlédnout řešení <ArrowUpRight size={18} aria-hidden="true" /></a>
              </div>
            </article>
          ))}
        </div>
      </ProductBlock>
    </ProductPage>
  )
}
