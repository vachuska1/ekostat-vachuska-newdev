import ProductSection from "@/components/product-section"

const productData = {
  title: "Chytré kontejnery",
  content: {
    text1:
      "Představujeme inovativní řešení pro efektivní třídění odpadu v obcích a městech. Naše chytré kontejnery jsou vybaveny technologiemi pro sledování jejich naplnění, což umožňuje efektivní plánování svozu odpadu.",
    text2:
      "Systém zahrnuje senzory, které monitorují stav naplnění kontejnerů a tyto informace jsou dostupné v online rozhraní. To umožňuje optimalizovat trasování svozových vozů a snižovat náklady na odvoz odpadu.",
  },
  images: ["/smart1.png", "/smart2.png", "/sklokont.png"],
}

export default function ChytreKontejneryPage() {
  return (
    <ProductSection
      id="chytre-kontejnery"
      title={productData.title}
      content={productData.content}
      images={productData.images}
      parent={{ href: "/nakladani-s-odpady#dalsi-reseni", title: "Nakládání s odpady" }}
    />
  )
}
