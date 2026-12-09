import { permanentRedirect } from "next/navigation"
import { productLinks } from "@/lib/products"

export default function UmeleKamenivoPage() {
  permanentRedirect(productLinks.aggregate.href)
}
