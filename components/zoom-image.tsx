"use client"

import { useRef } from "react"
import { Maximize2, X } from "lucide-react"

export default function ZoomImage({ src, alt, eager = false, fixedRatio = false }: { src: string; alt: string; eager?: boolean; fixedRatio?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button type="button" className="group relative block w-full overflow-hidden rounded-2xl border border-border bg-white text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" aria-label={`Zvětšit obrázek – ${alt}`} onClick={() => dialog.current?.showModal()}>
        <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={fixedRatio ? "block aspect-[4/3] w-full object-contain" : "block h-auto w-full"} />
        <span className="absolute bottom-3 right-3 rounded-lg bg-white p-2 text-primary shadow-sm group-hover:bg-accent"><Maximize2 size={20} aria-hidden="true" /></span>
      </button>
      <dialog ref={dialog} aria-label={alt} className="fixed inset-0 m-auto max-h-[94dvh] w-max max-w-[96vw] overflow-auto rounded-xl bg-white p-3 backdrop:bg-black/75" onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}>
        <form method="dialog" className="sticky top-0 mb-2 flex justify-end">
          <button autoFocus aria-label="Zavřít obrázek" className="rounded-lg bg-accent p-2 text-primary"><X aria-hidden="true" /></button>
        </form>
        <img src={src} alt={alt} loading="lazy" className="max-h-[78dvh] max-w-full object-contain" />
      </dialog>
    </>
  )
}
