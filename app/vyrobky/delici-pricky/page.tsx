import { DownloadLinks, ProductBlock, ProductHero, ProductPage, productMetadata } from "@/components/product-page"
import ZoomImage from "@/components/zoom-image"
import { productLinks } from "@/lib/products"

const title = "Superlehká příčka"
const subtitle = "Pro sklepní kóje, sklady, dílny, šatny a zázemí provozoven."
const cover = {
  src: "/produkty/pricka-sestava.webp",
  alt: "Sestava příčkových panelů v průběžných U profilech",
  fixedRatio: true,
}
const dimensions = [
  ["Šířky panelů", "300 nebo 600 mm"],
  ["Maximální délka", "3 000 mm"],
  ["Tloušťka panelu", "36 mm"],
]
const figures = [
  { src: "/produkty/pricka-panel-300.webp", alt: "Samostatný příčkový panel se šířkou 300 mm" },
  { src: "/produkty/pricka-panel-600.webp", alt: "Rozměrový výkres panelu 600 × 3 000 × 36 mm" },
  { src: "/produkty/pricka-detail-profilu.webp", alt: "Detail konce příčkového panelu s viditelným U profilem" },
]
const brochure = {
  title: "Superlehká příčka – prospekt (PDF)",
  href: "/dokumenty/superlehka-pricka-prospekt.pdf",
}

export const metadata = productMetadata(
  `${title} | EKOSTAT a.s.`,
  "Dělicí příčka s cementovláknitými deskami na UD profilech. Panely o tloušťce 36 mm a šířce 300 nebo 600 mm.",
  productLinks.partitions.href, cover.src, cover.alt,
)

export default function DeliciPrickyPage() {
  return (
    <ProductPage>
      <ProductHero title={title} subtitle={subtitle} image={cover}>
        <p className="text-lg leading-relaxed">Tenké příčkové panely umožňují rozdělit prostor suchou montáží bez zdění. Cementovláknité desky se z obou stran přinýtují nebo přišroubují k UD profilům.</p>
        <a className="action action-green mt-6" href="#poptavka-pricky">Poptat příčku</a>
      </ProductHero>
      <ProductBlock title="Rozměry a hmotnost">
        <dl className="grid gap-3 sm:grid-cols-3">
          {dimensions.map(([label, value]) => (
            <div key={label} className="rounded-xl border border-border bg-accent p-5">
              <dt className="font-medium">{label}</dt>
              <dd className="mt-2 text-2xl font-bold text-primary">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 max-w-3xl leading-relaxed">Panel 300 × 3 000 × 36 mm má plochu 0,9 m², váží <strong>17 kg</strong> a jeho plošná hmotnost je <strong>18,9 kg/m²</strong>.</p>
      </ProductBlock>
      <ProductBlock title="Panely a konstrukční detaily" tinted>
        <div className="grid items-start gap-5 md:grid-cols-3">
          {figures.map((figure) => (
            <figure key={figure.src}>
              <ZoomImage {...figure} fixedRatio />
              <figcaption className="mt-2 text-sm text-muted-foreground">{figure.alt}</figcaption>
            </figure>
          ))}
        </div>
      </ProductBlock>
      <ProductBlock title="Prospekt ke stažení"><DownloadLinks documents={[brochure]} /></ProductBlock>
      <ProductBlock title="Máte zájem o superlehkou příčku?" id="poptavka-pricky" tinted>
        <a className="action action-green" href="mailto:vachuska@ekostat.cz?subject=Popt%C3%A1vka%20%E2%80%93%20superlehk%C3%A1%20p%C5%99%C3%AD%C4%8Dka">Nezávazně poptat</a>
      </ProductBlock>
    </ProductPage>
  )
}
