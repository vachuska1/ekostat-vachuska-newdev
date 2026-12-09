import ProductSection from "@/components/product-section"

const productData = {
  title: "Mobilní kontejnery",
  content: {
    text1:
      "Mobilní kontejnery poskytují maximální flexibilitu v odpadovém hospodářství obcí a měst. Řeší lokální ekonomiku, zaměstnávání obyvatel, odstraňují drahé svozy, dovolují pružně reagovat na zaplnění.",
    text2:
      "Mohou být využity pro směsný komunální odpad i všechny tříděné složky. Nabízí velký objem i komfort pro občany i obsluhu.",
  },
  images: ["/Mobil1.jpg", "/Mobil2.jpg"],
}

export default function MobilniKontejneryPage() {
  return (
    <ProductSection
      id="mobilni-kontejnery"
      title={productData.title}
      content={productData.content}
      images={productData.images}
      parent={{ href: "/nakladani-s-odpady#dalsi-reseni", title: "Nakládání s odpady" }}
    />
  )
}
