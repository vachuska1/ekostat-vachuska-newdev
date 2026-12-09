import { ArrowUpRight, Building2, Flame, Layers, PanelTop, PanelsTopLeft } from "lucide-react"
import { DownloadLinks, ProductBlock, ProductHero, ProductPage, productMetadata } from "@/components/product-page"
import ZoomImage from "@/components/zoom-image"
import { downloads, productLinks } from "@/lib/products"
import { thermboardParameters } from "@/lib/thermboard"

const image = "/produkty/thermboard.webp"
const alt = "Desky ThermBoard a detail spoje vloženým perem 40 × 4 mm"
const title = "Desky ThermBoard"
const subtitle = "Systémové desky pro suché podlahy, příčky a předsazené stěny"

export const metadata = productMetadata(`${title} | EKOSTAT a.s.`, "Cementovláknité sendvičové desky ThermBoard pro suché podlahy, podlahové vytápění, příčky a stěny ECOWALL. Technické parametry a dokumentace.", productLinks.thermboard.href, image, alt)

const applications = [
  { ...productLinks.floors, icon: Layers },
  { title: "Podlahové vytápění", href: "#podlahove-vytapeni", icon: Flame },
  { ...productLinks.ecowall, icon: PanelTop },
  { ...productLinks.partitions, icon: PanelsTopLeft },
  { title: "Další stavební aplikace", href: "#poptavka", icon: Building2 },
]

export default function ThermBoardPage() {
  return (
    <ProductPage>
      <ProductHero title={title} subtitle={subtitle} image={{ src: image, alt }}>
        <p className="leading-relaxed">ThermBoard je systémová sendvičová deska tvořená dvěma cementovláknitými deskami a polystyrenovým jádrem. Je určena pro využití v suchých podlahových konstrukcích, dělicích příčkách, předsazených stěnách ECOWALL a dalších stavebních aplikacích.</p>
        <p className="mt-4 leading-relaxed">Díky kompaktním rozměrům, integrovanému izolačnímu jádru a systému spojování pomocí vloženého pera umožňuje jednoduchou manipulaci a rychlou montáž.</p>
        <a href="#poptavka" className="action action-green mt-6">Nezávazně poptat</a>
      </ProductHero>
      <ProductBlock title="Technické parametry">
        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full border-collapse text-left text-sm sm:text-base">
            <caption className="sr-only">Technické parametry ThermBoard podle technického listu verze 1.1</caption>
            <thead className="bg-primary text-white"><tr><th scope="col" className="p-3 sm:px-5">Parametr</th><th scope="col" className="p-3 sm:px-5">Hodnota</th></tr></thead>
            <tbody>{thermboardParameters.map(([parameter, value]) => (
              <tr className="border-t border-border even:bg-accent" key={parameter}><th scope="row" className="p-3 font-semibold sm:px-5">{parameter}</th><td className="p-3 sm:px-5">{value}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </ProductBlock>
      <ProductBlock title="Skladba a spojování desek" tinted>
        <div className="grid items-center gap-6 lg:grid-cols-[2fr_1fr]">
          <ZoomImage src="/produkty/thermboard-rez.webp" alt="Půdorys a řez deskou ThermBoard s rozměry obvodové drážky a spojovacího pera" />
          <p className="text-lg leading-relaxed">Desky se spojují na sraz pomocí vloženého pera 40 × 4 mm. Pero se ukládá do obvodových drážek 5 × 20 mm a lepí nízkoexpanzní PUR lepicí pěnou.</p>
        </div>
      </ProductBlock>
      <ProductBlock title="Oblasti použití">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map(({ title, href, icon: Icon }) => (
            <li key={href}><a className="flex h-full items-center gap-4 rounded-xl border border-border p-5 font-semibold hover:bg-accent" href={href}><Icon className="shrink-0 text-primary" aria-hidden="true" />{title}<ArrowUpRight size={18} className="ml-auto shrink-0 text-primary" aria-hidden="true" /></a></li>
          ))}
        </ul>
      </ProductBlock>
      <ProductBlock title="Podlahové vytápění" id="podlahove-vytapeni" tinted>
        <p className="mb-6 max-w-3xl leading-relaxed">V suché podlaze se desky ThermBoard ukládají na lehký podsyp EKOSTAB. Schéma ukazuje příklad skladby s rozvody a podlahovým vytápěním.</p>
        <div className="max-w-4xl"><ZoomImage src="/produkty/thermboard-podlaha.webp" alt="Řez podlahou s lehkým podsypem EKOSTAB, deskami ThermBoard a podlahovým vytápěním" /></div>
      </ProductBlock>
      <ProductBlock title="Dělicí příčky" id="delici-pricky">
        <p className="max-w-3xl leading-relaxed">Desky ThermBoard lze použít také pro dělicí konstrukce v interiéru. Vhodnou skladbu příčky je třeba určit podle požadavků konkrétní stavby. Pro podrobnosti k použití desek v příčkách nás kontaktujte.</p>
        <a href="#poptavka" className="action action-green mt-5">Poptat řešení příčky</a>
      </ProductBlock>
      <ProductBlock title="Dokumenty ke stažení"><DownloadLinks documents={[downloads.board]} /></ProductBlock>
      <ProductBlock title="Máte zájem o desky ThermBoard?" id="poptavka" tinted>
        <div className="flex flex-wrap gap-3">
          <a href="mailto:vachuska@ekostat.cz?subject=Popt%C3%A1vka%20ThermBoard" className="action action-green">Nezávazně poptat</a>
          <a href={downloads.board.href} download className="action">Stáhnout technický list</a>
        </div>
      </ProductBlock>
    </ProductPage>
  )
}
