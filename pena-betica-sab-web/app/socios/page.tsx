'use client'
import { useState } from 'react'
import { CONFIG } from '@/lib/config'
import { Field, Select } from '@/components/ui'

export default function Socios(){
  const [form, setForm] = useState({
    nombre:'', dni:'', email:'', telefono:'', fechaNacimiento:'', direccion:'', poblacion:'Sant Andreu de la Barca', cp:'', tipo:'Adulto', modalidad:'Alta', datosBetis:'Ninguno', metodoPago:'Transferencia', consentimiento:false
  })
  const precio = form.modalidad==='Renovación' ? CONFIG.cuotas.renovacion : (form.tipo==='Adulto' ? CONFIG.cuotas.adulto_alta : CONFIG.cuotas.infantil_senior_alta)
  const onChange=(e:any)=>{const {name,value,type,checked}=e.target; setForm(f=>({...f,[name]: type==='checkbox'?checked:value}))}
  const [sent,setSent]=useState(false)

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h3 className="text-2xl font-bold mb-2">Alta / Renovación de socio</h3>
      <p className="text-sm text-neutral-700 mb-6">Completa el formulario. Te contactaremos por email/WhatsApp para finalizar el pago.</p>
      <div className="grid md:grid-cols-3 gap-6">
        <form onSubmit={(e)=>{e.preventDefault(); setSent(true)}} className="md:col-span-2 rounded-3xl border bg-white/80 p-6 shadow-sm">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Nombre y apellidos" name="nombre" value={form.nombre} onChange={onChange} required/>
            <Field label="DNI/NIE" name="dni" value={form.dni} onChange={onChange}/>
            <Field label="Email" name="email" type="email" value={form.email} onChange={onChange} required/>
            <Field label="Teléfono" name="telefono" value={form.telefono} onChange={onChange}/>
            <Field label="Fecha de nacimiento" name="fechaNacimiento" type="date" value={form.fechaNacimiento} onChange={onChange}/>
            <Field label="Dirección" name="direccion" value={form.direccion} onChange={onChange}/>
            <Field label="Población" name="poblacion" value={form.poblacion} onChange={onChange}/>
            <Field label="Código postal" name="cp" value={form.cp} onChange={onChange}/>
            <Select label="Tipo" name="tipo" value={form.tipo} onChange={onChange} options={["Adulto","Infantil","Senior"]}/>
            <Select label="Modalidad" name="modalidad" value={form.modalidad} onChange={onChange} options={["Alta","Renovación"]}/>
            <Select label="Datos del Betis" name="datosBetis" value={form.datosBetis} onChange={onChange} options={["Socio/Abonado","SOY BÉTICO","Ninguno"]}/>
            <Select label="Método de pago" name="metodoPago" value={form.metodoPago} onChange={onChange} options={["Transferencia","Bizum"]}/>
            <div className="sm:col-span-2 flex items-start gap-3 mt-2">
              <input id="consent" type="checkbox" name="consentimiento" checked={form.consentimiento} onChange={onChange} className="mt-1" required/>
              <label htmlFor="consent" className="text-sm text-neutral-700">Acepto el tratamiento de mis datos (RGPD).</label>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm">Precio a pagar: <b>{precio}€</b></p>
            <button className="rounded-2xl bg-emerald-600 px-6 py-3 font-semibold text-white">Enviar solicitud</button>
          </div>
          {sent && <p className="mt-3 text-sm text-emerald-700">Solicitud registrada. Te contactamos desde {CONFIG.email}.</p>}
        </form>
        <aside className="md:col-span-1 rounded-3xl border bg-white/80 p-6 shadow-sm">
          <h4 className="font-semibold">Instrucciones de pago</h4>
          {CONFIG.pagos.modo==='manual' ? (
            <p className="text-sm mt-2">De momento, gestionamos el pago por email/WhatsApp. En cuanto activemos IBAN y Bizum aparecerán aquí.</p>
          ):(
            <div className="text-sm space-y-2 mt-2">
              <p><b>Transferencia</b> · IBAN: {CONFIG.pagos.iban}</p>
              <p><b>Bizum</b>: {CONFIG.pagos.bizum}</p>
              <p>Concepto: <b>{CONFIG.pagos.concepto}</b></p>
            </div>
          )}
          <p className="mt-4 text-sm">Contacto: <b>{CONFIG.email}</b> · WhatsApp: <b>{CONFIG.whatsapp}</b></p>
        </aside>
      </div>
    </section>
  )
}
