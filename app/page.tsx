import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-light tracking-tight text-balance">
                  Joias que contam histórias
                </h1>
                <p className="text-lg text-muted-foreground font-light">
                  Cada peça é uma celebração de elegância, artesanato e exclusividade. Descobra nossa coleção de joias
                  certificadas e semi-joias premium.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-light tracking-wide hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                  Explorar Coleções <ArrowRight className="w-4 h-4" />
                </button>
                <button className="px-8 py-3 border border-border text-foreground rounded-lg font-light tracking-wide hover:bg-muted transition-colors">
                  Agendar Consulta
                </button>
              </div>
            </div>
            <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/images/hero-jewelry.jpg"
                alt="Luxury jewelry collection showcase"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-20 px-4 md:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">Nossas Coleções</h2>
            <p className="text-muted-foreground font-light max-w-2xl mx-auto">
              Cada coleção foi cuidadosamente curada com as mais belas e raras peças
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Diamantes Certificados",
                image: "/images/diamond-collection.jpg",
                desc: "Explore nossa seleção de peças exclusivas e certificadas",
              },
              {
                title: "Semi-Joias Exclusivas",
                image: "/images/semi-joias-collection.jpg",
                desc: "Explore nossa seleção de peças exclusivas e certificadas",
              },
              {
                title: "Jóias Personalizadas",
                image: "/images/custom-jewelry.jpg",
                desc: "Explore nossa seleção de peças exclusivas e certificadas",
              },
            ].map((collection) => (
              <div
                key={collection.title}
                className="bg-card rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-light tracking-wide text-foreground">{collection.title}</h3>
                  <p className="text-sm text-muted-foreground font-light">{collection.desc}</p>
                  <button className="text-primary font-light text-sm tracking-wide hover:gap-2 flex items-center gap-1 transition-all">
                    Ver Coleção <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-12 text-center">Mais Procurados</h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "Anel em Ouro", image: "/images/product-diamond-ring.jpg", price: "R$ 2.500,00" },
              { name: "Colar em Ouro Rosé", image: "/images/product-necklace.jpg", price: "R$ 2.100,00" },
              { name: "Pulseira de Ouro", image: "/images/product-bracelet.jpg", price: "R$ 2.900,00" },
              { name: "Brincos com Safira", image: "/images/product-earrings.jpg", price: "R$ 1.800,00" },
            ].map((item) => (
              <div key={item.name} className="space-y-4 group cursor-pointer">
                <div className="relative w-full h-80 rounded-lg overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="font-light text-lg text-foreground">{item.name}</h3>
                  <p className="text-sm text-muted-foreground font-light">Com diamante certificado</p>
                  <p className="font-light text-accent pt-2">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar Section */}
      <section className="py-16 px-4 md:px-8 bg-primary/5 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <h4 className="font-light text-lg text-foreground mb-2">100% Certificadas</h4>
              <p className="text-sm text-muted-foreground font-light">Todas as gemas com certificado internacional</p>
            </div>
            <div>
              <h4 className="font-light text-lg text-foreground mb-2">Garantia Vitalícia</h4>
              <p className="text-sm text-muted-foreground font-light">Proteção completa de suas joias</p>
            </div>
            <div>
              <h4 className="font-light text-lg text-foreground mb-2">Manutenção Grátis</h4>
              <p className="text-sm text-muted-foreground font-light">Limpeza e revisão com especialistas</p>
            </div>
            <div>
              <h4 className="font-light text-lg text-foreground mb-2">Compre Agora, Pague Depois</h4>
              <p className="text-sm text-muted-foreground font-light">Parcelamento em até 24x sem juros</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6">
            Pronto para encontrar sua joia perfeita?
          </h2>
          <p className="text-muted-foreground font-light mb-8 text-lg">
            Agende uma consulta com nossos especialistas para uma experiência personalizada
          </p>
          <button className="px-12 py-4 bg-accent text-accent-foreground rounded-lg font-light tracking-wide hover:opacity-90 transition-opacity text-lg">
            Agendar Agora
          </button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
