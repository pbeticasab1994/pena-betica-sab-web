import data from '@/content/noticias.json'
export default function Noticias(){
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h3 className="text-2xl font-bold mb-4">Noticias</h3>
      <div className="grid md:grid-cols-3 gap-4">
        {data.map((n:any,i:number)=> (
          <article key={i} className="rounded-2xl border bg-white/80 p-4">
            <div className="h-32 rounded-xl bg-gradient-to-br from-emerald-500/20 to-white mb-3" />
            <h4 className="font-semibold">{n.titulo}</h4>
            <p className="text-sm text-neutral-700">{n.resumen}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
