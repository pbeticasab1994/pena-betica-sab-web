import Link from 'next/link'
import { CONFIG } from '@/lib/config'
export default function Home(){
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">Orgullo verdiblanco en Sant Andreu de la Barca</h2>
        <p className="mt-3 text-neutral-700">Quedadas, viajes, fútbol en pantalla grande y buen ambiente. Únete y disfruta la temporada 25/26.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/socios" className="rounded-2xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:opacity-90">Hazte socio</Link>
          <Link href="/eventos" className="rounded-2xl border px-5 py-3 font-semibold hover:bg-white">Eventos</Link>
        </div>
      </div>
      <div className="rounded-3xl p-6 border bg-white/70 shadow-sm">
        <ul className="space-y-2 text-sm">
          <li>• Cuota <b>Adulto Alta</b>: {CONFIG.cuotas.adulto_alta}€</li>
          <li>• <b>Infantil/Senior Alta</b>: {CONFIG.cuotas.infantil_senior_alta}€</li>
          <li>• <b>Renovación</b>: {CONFIG.cuotas.renovacion}€</li>
          <li>• Pago por <b>Transferencia</b> o <b>Bizum</b> (en cuanto se activen)</li>
        </ul>
      </div>
    </section>
  )
}
