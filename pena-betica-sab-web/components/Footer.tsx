export default function Footer(){
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="h-2 w-full bg-gradient-to-r from-emerald-600 via-white to-emerald-600 rounded-full mb-4" />
        <p className="text-xs text-neutral-600">© {new Date().getFullYear()} Peña Bética SAB.</p>
      </div>
    </footer>
  )
}
