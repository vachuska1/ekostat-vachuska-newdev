import RampPresentation from "@/components/ramp-presentation"
import { ProductHero, ProductPage, productMetadata } from "@/components/product-page"

export const metadata = productMetadata(
  "Nakládání s odpady a variabilní rampy | EKOSTAT a.s.",
  "Modulární betonová rampa pro sběrný dvůr. Návrh dispozice, kontejnerová stání, možnosti rozšíření a poptávka.",
  "/nakladani-s-odpady", "/produkty/rampa-celek.webp", "Variabilní modulární rampa pro kontejnery",
)

export default function NakladaniSOdpadyPage() {
  return (
    <ProductPage>
      <ProductHero title="Nakládání s odpady" subtitle="Variabilní modulární rampy pro sběrné dvory"
        image={{ src: "/produkty/rampa-celek.webp", alt: "Variabilní modulární rampa s kontejnerovými stáními" }}>
        <p className="leading-relaxed">Společnost EKOSTAT a.s. se v oblasti nakládání s odpady specializuje na variabilní modulární rampy pro sběrné dvory a specializované firmy zabývající se zpracováním odpadů. Modulární konstrukce usnadňuje a zrychluje třídění i manipulaci s odpady.</p>
        <p className="mt-4 leading-relaxed">Modulární provedení umožňuje přizpůsobit uspořádání ramp konkrétnímu prostoru a potřebám provozovatele. Pomáháme tak zjednodušit každodenní provoz sběrných dvorů a usnadnit občanům i firmám odevzdávání vytříděných odpadů.</p>
        <a className="action action-green mt-6" href="#variabilni-rampy">Prohlédnout rampy</a>
      </ProductHero>
      <RampPresentation />
    </ProductPage>
  )
}
