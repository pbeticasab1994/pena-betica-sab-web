import Image from 'next/image'
import Link from 'next/link'
import { CONFIG } from '@/lib/config'
export default function Header(){
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b border-emerald-600/20">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-4">
        <Image src="/escudo.png" alt="Escudo" width={48} height={48} className="drop-shadow"/>
        <div className="flex-1">
          <h1 className="text-lg sm:text-xl font-semibold tracking-tight">{CONFIG.nombre}</h1>
          <p className="text-xs sm:text-sm text-neutral-600">CIF {CONFIG.cif} · {CONFIG.domicilio}</p>
        </div>
        <Link href="/socios" className="inline-flex items-center rounded-2xl border border-emerald-600 px-4 py-2 text-sm font-semibold hover:bg-emerald-600 hover:text-white transition">Hazte socio</Link>
      </div>
    </header>
  )
}
