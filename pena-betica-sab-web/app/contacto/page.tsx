import { CONFIG } from '@/lib/config'
export default function Contacto(){
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h3 className="text-2xl font-bold mb-2">Contacto</h3>
      <p className="text-sm">Email: <b>{CONFIG.email}</b> · WhatsApp: <b>{CONFIG.whatsapp}</b></p>
      <p className="text-sm mt-2">Domicilio social: {CONFIG.domicilio}</p>
      <p className="text-xs text-neutral-600 mt-4">Asociación sin ánimo de lucro. CIF {CONFIG.cif}. Aviso legal y privacidad adaptados al RGPD.</p>
    </section>
  )
}
