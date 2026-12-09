import ProductSection from "@/components/product-section"

const productData = {
  title: "Chytré kontejnery",
  content: {
    text1:
      "Nabízíme moderní řešení pro sběr a třídění odpadu v podobě chytrých kontejnerů. Tyto inteligentní systémy jsou vybaveny senzory pro monitorování naplněnosti a optimalizaci svozu odpadu.",
    text2:
      "Naše chytré kontejnery podporují efektivní třídění různých typů odpadu včetně skla, plastů a dalších materiálů. Systém umožňuje vzdálené monitorování a správu prostřednictvím mobilních aplikací.",
    text3:
      "Chytré kontejnery přispívají k udržitelnému nakládání s odpady, snižují náklady na svoz a zvyšují míru recyklace v obcích a městech.",
  },
  images: ["/smart1-new.png", "/smart2-new.png", "/sklo-new.webp", "/plast-new.webp"],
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
