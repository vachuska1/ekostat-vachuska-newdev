import ProductSection from "@/components/product-section"

const environmentData = {
  title: "Environment",
  content: {
    text1:
      "Společnost EKOSTAT a.s. se zabývá využitím širokého okruhu odpadních materiálů. Největší pozornost věnujeme zpracování prašných anorganických odpadů, stavebních a demoličních odpadů.",
    text2:
      "Stavíme na moderních řešeních, která vedou v průmyslu výroby stavebních hmot a zpracování odpadů ke snižování nákladů a zároveň ke snižování spotřeby přírodních neobnovitelných zdrojů.",
    text3:
      "Opíráme se o vlastní, více jak 20leté zkušenosti v oblasti zpracování vybraných odpadů a jejich praktické využití. Naším cílem je přispívat k udržitelné výrobě stavebních hmot, a to nejenom efektivním využitím dostupných odpadních materiálů, spolupráci s výrobci stavebních hmot a municipalitami, ale také cílenou osvětou.",
  },
  images: ["/kamenivo4.jpg"],
}

export default function EnvironmentPage() {
  return (
    <ProductSection
      id="environment"
      title={environmentData.title}
      content={environmentData.content}
      images={environmentData.images}
    />
  )
}
