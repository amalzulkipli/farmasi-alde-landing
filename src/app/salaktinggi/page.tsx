import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ValueProposition from '@/components/ValueProposition'
import ServicesGrid from '@/components/ServicesGrid'
import ProductsShowcase from '@/components/ProductsShowcase'
import About from '@/components/About'
import Locations from '@/components/Locations'
import Footer from '@/components/Footer'

export default function SalakTinggi() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <Hero />
        <ValueProposition />
        <ServicesGrid />
        <ProductsShowcase />
        <About />
        <Locations />
      </main>
      <Footer
        entity={{
          name: 'ALDE ALLL STAR PLT',
          registrationNumber: '202504001392 (LLP0042893-LGN)',
        }}
      />
    </div>
  )
}
