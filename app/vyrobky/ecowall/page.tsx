import { AlignVerticalJustifyCenter, BrickWall, Cable, Clock, House, Layers, Ruler, Wind } from "lucide-react"
import { DownloadLinks, ProductBlock, ProductHero, ProductPage, productMetadata } from "@/components/product-page"
import ZoomImage from "@/components/zoom-image"
import { downloads, productLinks } from "@/lib/products"

const title = "ECOWALL – tenká odvětrávaná předsazená stěna"
const image = "/produkty/ecowall.webp"
const alt = "Řez předsazenou stěnou ECOWALL s deskou ThermBoard a modrými šipkami proudění vzduchu"
export const metadata = productMetadata(`${title} | EKOSTAT a.s.`, "Předsazená stěna ECOWALL do sklepa i dalších prostor. Skladba s deskou ThermBoard, odvětrání vlhkých stěn a montážní postup.", productLinks.ecowall.href, image, alt)

const benefits = [
  [Ruler, "Minimální ztráta užitného prostoru"],
  [Layers, "Tenký panel ThermBoard o tloušťce 29 mm"],
  [Wind, "Možnost odvětrávání původního zdiva"],
  [AlignVerticalJustifyCenter, "Vyrovnání nerovných stěn"],
  [Clock, "Rychlá montáž"],
  [Cable, "Možnost vedení instalací v dutině"],
  [BrickWall, "Rovný omítaný povrch"],
  [House, "Využití při rekonstrukcích i novostavbách"],
] as const

const uses = ["Vlhké sklepy", "Starší rodinné domy", "Hospodářská stavení", "Technické prostory", "Nerovné zdivo", "Rekonstrukce starších objektů"]
const layers = ["Původní zdivo", "Větraná mezera", "Nosný rošt CD a UD", "Deska ThermBoard 29 mm", "Armovací tmel a perlinka", "Penetrace a finální omítka"]
const steps = [
  ["Nosný rastr", "Vytvořte vertikální nosný rastr ze sádrokartonových profilů před stávajícím zdivem."],
  ["Montáž desek ThermBoard", "Připevněte desky vruty k nosnému rastru."],
  ["Lepení spojů", "Slepte spoje desek nízkoexpanzní PUR lepicí pěnou."],
  ["Adhezní můstek", "Naneste adhezní můstek na povrch desek ThermBoard."],
  ["Armovací tmel", "Naneste základní vrstvu armovacího tmelu."],
  ["Vložení perlinky", "Vložte perlinku do čerstvého tmelu s přesahy pásů alespoň 10 cm."],
  ["Zakrytí perlinky", "Další vrstvou tmelu zakryjte perlinku a vyrovnejte povrch."],
  ["Penetrační nátěr pod omítku", "Penetraci naneste po úplném vyzrání a vyschnutí armovací vrstvy."],
]
const assemblyImages = [
  ["rost", "Nosný rošt a panely před původním zdivem"],
  ["montaz", "Mechanické upevnění desek na profily"],
  ["instalace", "Vedení vhodných instalací v dutině"],
]

export default function EcowallPage() {
  return (
    <ProductPage>
      <ProductHero title={title} subtitle="Nová rovná stěna. Původní zdivo může větrat." image={{ src: image, alt }}>
        <p className="leading-relaxed">ECOWALL vytváří před stávajícím zdivem tenkou konstrukci s větranou dutinou. Desky <a href={productLinks.thermboard.href} className="font-semibold text-primary underline">ThermBoard</a> se mechanicky upevňují na kovový rastr z profilů CD a UD a jejich spoje se lepí nízkoexpanzní PUR lepicí pěnou.</p>
        <p className="mt-4 leading-relaxed">Armovací vrstva s perlinkou a následná povrchová úprava vytvářejí rovnou stěnu. V dutině zůstává prostor pro navržené odvětrávání a vhodné instalace.</p>
        <a href="#poptavka" className="action action-green mt-6">Nezávazně poptat</a>
      </ProductHero>
      <ProductBlock title="Hlavní výhody">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(([Icon, text]) => <li key={text} className="rounded-xl border border-border p-5 font-semibold"><Icon className="mb-3 text-primary" aria-hidden="true" />{text}</li>)}
        </ul>
      </ProductBlock>
      <ProductBlock title="Kde se ECOWALL uplatní" tinted>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{uses.map((use) => <li key={use} className="rounded-xl border border-border bg-white px-5 py-4 font-medium">{use}</li>)}</ul>
      </ProductBlock>
      <ProductBlock title="Skladba konstrukce">
        <ol className="mb-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{layers.map((layer, index) => <li key={layer} className="flex items-center gap-3 rounded-xl bg-accent p-4 font-medium"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-white">{index + 1}</span>{layer}</li>)}</ol>
        <div className="grid gap-4 md:grid-cols-3">{assemblyImages.map(([name, caption]) => <figure key={name}><ZoomImage src={`/produkty/ecowall-${name}.webp`} alt={caption} /><figcaption className="mt-2 text-sm text-muted-foreground">{caption}</figcaption></figure>)}</div>
      </ProductBlock>
      <ProductBlock title="Odvětrání přizpůsobené konkrétní stavbě" tinted>
        <div className="grid items-center gap-6 md:grid-cols-2">
          <ZoomImage src={image} alt={alt} />
          <div className="space-y-4 leading-relaxed">
            <p>Dutinu lze podle návrhu odvětrávat přirozeně pomocí větracích otvorů nebo nuceně pomocí ventilátoru. Návrh musí odpovídat vlhkostním poměrům konkrétní stavby.</p>
            <p className="rounded-xl border border-border bg-white p-5 font-medium">Systém nenahrazuje odstranění příčin zatékání, hydroizolaci ani další nezbytná sanační opatření.</p>
          </div>
        </div>
      </ProductBlock>
      <ProductBlock title="Montáž krok za krokem" id="montaz">
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{steps.map(([heading, description], index) => (
          <li key={heading} className="overflow-hidden rounded-xl border border-border bg-white">
            <img src={`/produkty/ecowall-krok-${index + 1}.webp`} alt={index === 7 ? "Karta z montážního podkladu pro penetraci pod omítku" : heading} loading="lazy" decoding="async" width={700} height={700} className="aspect-square w-full object-cover" />
            <div className="p-5"><h3 className="flex items-center gap-3 text-lg font-bold"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-white">{index + 1}</span>{heading}</h3><p className="mt-3 leading-relaxed">{description}</p></div>
          </li>
        ))}</ol>
        <p className="mt-6 font-medium">Po penetraci následuje finální povrchová úprava, například tenká omítka podle navržené skladby.</p>
      </ProductBlock>
      <ProductBlock title="Ke stažení" tinted><DownloadLinks documents={[downloads.brochure, downloads.installation, downloads.board]} /></ProductBlock>
      <ProductBlock title="Máte zájem o předsazenou stěnu ECOWALL?" id="poptavka"><a href="mailto:vachuska@ekostat.cz?subject=Popt%C3%A1vka%20ECOWALL" className="action action-green">Nezávazně poptat</a></ProductBlock>
    </ProductPage>
  )
}
