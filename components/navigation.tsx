"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { productLinks } from "@/lib/products"

const mainLinks = [
  { title: "Nakládání s odpady – variabilní rampy", href: "/nakladani-s-odpady" },
  { title: "Environment", href: "/environment" },
  { title: "Přírodní kámen", href: "https://www.krasnykamen.cz/" },
]
const navLink = "flex items-center gap-2 whitespace-nowrap rounded-lg px-2.5 py-2.5 text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"

export default function Navigation() {
  const [mobile, setMobile] = useState(false)
  const [products, setProducts] = useState(false)
  const mobileButton = useRef<HTMLButtonElement>(null)
  const productButton = useRef<HTMLButtonElement>(null)

  function closeMenu() {
    setMobile(false)
    setProducts(false)
  }

  return (
    <nav aria-label="Hlavní navigace" className="site-nav sticky top-0 z-50 border-b border-white/10 bg-primary text-white shadow-sm"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        if (products) {
          setProducts(false)
          productButton.current?.focus()
        } else if (mobile) {
          closeMenu()
          mobileButton.current?.focus()
        }
      }}>
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
        <Link href="/" onClick={closeMenu} className="shrink-0 whitespace-nowrap text-2xl font-bold tracking-tight">EKOSTAT a.s.</Link>
        <button ref={mobileButton} type="button" className="rounded-lg p-2 hover:bg-white/10 lg:hidden" aria-label={mobile ? "Zavřít menu" : "Otevřít menu"} aria-expanded={mobile} aria-controls="hlavni-menu" onClick={() => {
          if (mobile) closeMenu()
          else setMobile(true)
        }}>
          {mobile ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <ul id="hlavni-menu" className={`${mobile ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto border-t border-white/15 bg-primary px-4 py-3 lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0`}>
          <li className="relative" onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setProducts(false)
          }}>
            <button type="button" ref={productButton} className={`${navLink} w-full justify-between`} aria-expanded={products} aria-controls="menu-vyrobky" onClick={() => setProducts(!products)}>
              Výrobky <ChevronDown size={16} aria-hidden="true" className={products ? "rotate-180" : undefined} />
            </button>
            <ul id="menu-vyrobky" hidden={!products} className="ml-3 border-l border-white/20 pl-2 lg:absolute lg:left-0 lg:top-full lg:ml-0 lg:w-64 lg:rounded-xl lg:border lg:border-border lg:bg-white lg:p-1.5 lg:text-foreground lg:shadow-xl">
              {Object.values(productLinks).map(({ title, href }) => (
                <li key={title}><Link href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel={href.startsWith("https:") ? "noopener noreferrer" : undefined} onClick={closeMenu} className="block rounded-lg px-3 py-2.5 text-sm hover:bg-white/10 lg:hover:bg-accent">{title}</Link></li>
              ))}
            </ul>
          </li>
          {mainLinks.map(({ title, href }) => (
            <li key={href}><Link href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel={href.startsWith("https:") ? "noopener noreferrer" : undefined} onClick={closeMenu} className={navLink}>{title}</Link></li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
