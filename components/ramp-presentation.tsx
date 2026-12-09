import { ArrowDown, Route, Layers, Maximize, Truck, Scale, ClipboardList } from "lucide-react"
import { ProductBlock } from "@/components/product-page"
import ZoomImage from "@/components/zoom-image"
import RampInquiry from "@/components/ramp-inquiry"

const features = [
  { icon: Route, title: "Vykládka a jednosměrný provoz", text: "Z vyvýšené plochy mohou návštěvníci odkládat i rozměrný odpad do kontejnerů bez použití žebříků. Nájezdy se svodidly lze navrhnout pro osobní vozidla a příjezd s výjezdem uspořádat jednosměrně." },
  { icon: Truck, title: "Přístup ke kontejnerům", text: "Kontejnery stojí vedle vykládací hrany. Dispozice může oddělit pohyb návštěvníků od prostoru potřebného k výměně kontejnerů a manipulaci s nimi." },
  { icon: Layers, title: "Montáž z prefabrikovaných dílů", text: "Betonové segmenty se osazují na připravené štěrkové lože a propojují spojovacími sponami. Prefabrikace zjednodušuje montáž na místě i případnou demontáž." },
  { icon: Maximize, title: "Rozšíření, přestavba a přemístění", text: "Moduly umožňují upravit délku rampy i počet kontejnerových stání. Rozebíratelná konstrukce může sloužit také dočasným sběrným dvorům a podle podmínek ji lze přemístit." },
  { icon: Scale, title: "Přístřešky, vážení a chytré prvky", text: "Sestavu lze už při návrhu připravit na zastřešení vybraných stání, vážení nebo další prvky pro sledování a řízení provozu." },
  { icon: ClipboardList, title: "Dispozice a technická podpora", text: "Pro malé i velké sběrné dvory lze připravit varianty podle rozměrů pozemku, počtu stání, příjezdů i provozu obsluhy. Při konzultaci probereme návrh sestavy, dostupnou dokumentaci a přípravu instalace." },
]

const gallery = [
  { src: "/produkty/rampa-celek.webp", alt: "Celkový pohled na modulární rampu s kontejnery" },
  { src: "/produkty/rampa-drateny-model.webp", alt: "Drátěný model rampy s nájezdy a kontejnerovými stáními" },
  { src: "/produkty/rampa-segmenty.webp", alt: "Rozložená sestava prefabrikovaných betonových dílů a svodidel" },
  { src: "/produkty/rampa-napojeni.webp", alt: "Detail napojení nájezdu a kontejnerového stání" },
  { src: "/produkty/rampa-pristresek.webp", alt: "Varianta rampy s přístřeškem nad kontejnery" },
  { src: "/produkty/rampa-kapacity.webp", alt: "Sestavy pro rozdílné počty kontejnerů" },
  { src: "/produkty/rampa-sestava.webp", alt: "Příklad sestavy s odlišně uspořádanými kontejnerovými stáními" },
  { src: "/produkty/rampa-dispozice.webp", alt: "Dispoziční návrh sběrného dvora s vyznačenou trasou vozidel" },
  { src: "/produkty/rampa-zavora.webp", alt: "Nájezd na rampu s doplňkovou vjezdovou závorou" },
]

export default function RampPresentation() {
  const policyUrl = process.env.RAMP_PRIVACY_POLICY_URL
  const inquiryAvailable = Boolean(policyUrl && process.env.RESEND_API_KEY && process.env.RAMP_MAIL_FROM && process.env.RAMP_MAIL_TO && process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)

  return (
    <>
      <ProductBlock title="Moderní variabilní modulární rampa pro sběrné dvory" id="variabilni-rampy" tinted>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="max-w-3xl text-lg leading-relaxed">Modulární betonová rampa zpřístupňuje kontejnery shora a umožňuje navrhnout trasu vozidel podle prostoru sběrného dvora. Prefabrikované segmenty tvoří sestavu, kterou lze postupně upravovat s ohledem na provoz a množství sbíraných komodit.</p>
            <a href="#poptavka-rampa" className="action action-green mt-6">Poptat rampu <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
          <ZoomImage {...gallery[0]} eager />
        </div>
      </ProductBlock>
      <ProductBlock title="Návrh a provoz sběrného dvora">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-xl border border-border p-5"><Icon className="mb-4 text-primary" aria-hidden="true" /><h3 className="mb-2 text-lg font-bold">{title}</h3><p className="leading-relaxed">{text}</p></article>)}
        </div>
      </ProductBlock>
      <ProductBlock title="Vizualizace rampy" tinted>
        <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">{gallery.map((item) => <figure key={item.src}><ZoomImage {...item} fixedRatio /><figcaption className="mt-2 text-sm text-muted-foreground">{item.alt}</figcaption></figure>)}</div>
      </ProductBlock>
      <ProductBlock title="Máte zájem o variabilní rampu pro váš sběrný dvůr?" id="poptavka-rampa">
        <RampInquiry policyUrl={policyUrl} available={inquiryAvailable} />
      </ProductBlock>
    </>
  )
}
