import './globals.css'
import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
export const metadata: Metadata = { title: 'Peña Bética SAB', description: 'Familia verdiblanca de Sant Andreu de la Barca' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen w-full bg-gradient-to-b from-[#0b8b43]/20 via-white to-[#0b8b43]/10 text-neutral-900">
        <Header/>
        <main>{children}</main>
        <Footer/>
      </body>
    </html>
  )
}
