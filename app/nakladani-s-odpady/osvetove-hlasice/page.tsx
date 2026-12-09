import ProductSection from "@/components/product-section"

const productData = {
  title: "Osvětové hlásiče",
  content: {
    text1:
      "Moderní osvěta s umístěním designových hlásičů na veřejné prostranství, skrytě i do kontejnerů na tříděný odpad. Hlásiče jsou nástrojem pro operativní komunikaci informací, instrukcí a vzdělávání. Hlásiče je možné využívat v různých odvětvích, od veřejných prostor a institucí, školy, sportoviště, nemocnice až po průmyslové provozy s cílem vzdělávat, navigovat nebo instruovat.",
  },
  images: ["/Hlasic1.png", "/Hlasic3.png"],
}

export default function OsvetoveHlasicePage() {
  return (
    <ProductSection
      id="osvetove-hlasice"
      title={productData.title}
      content={productData.content}
      images={productData.images}
      parent={{ href: "/nakladani-s-odpady#dalsi-reseni", title: "Nakládání s odpady" }}
    />
  )
}
