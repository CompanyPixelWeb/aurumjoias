import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import { Star } from "lucide-react"

export default function CollectionsPage() {
  const collections = [
    {
      name: "Diamantes Certificados",
      description: "Coleção de diamantes GIA e IGI certificados com pureza excepcional",
      image: "/images/diamond-collection.jpg",
      products: 12,
      priceRange: "R$ 1.500 - R$ 50.000",
    },
    {
      name: "Semi-Joias Exclusivas",
      description: "Peças sofisticadas em ouro 18K com gemas selecionadas",
      image: "/images/semi-joias-collection.jpg",
      products: 28,
      priceRange: "R$ 300 - R$ 5.000",
    },
    {
      name: "Jóias Personalizadas",
      description: "Crie sua joia única com design personalizado e consultoria especializada",
      image: "/images/custom-jewelry.jpg",
      products: "Sob demanda",
      priceRange: "Consultoria gratuita",
    },
  ]

  const allProducts = [
    {
      name: "Anel Solitário Diamante",
      image: "/images/product-diamond-ring.jpg",
      price: "R$ 3.500",
      rating: 5,
      reviews: 24,
    },
    { name: "Colar em Ouro Rosé", image: "/images/product-necklace.jpg", price: "R$ 2.100", rating: 5, reviews: 18 },
    { name: "Brincos com Safira", image: "/images/product-earrings.jpg", price: "R$ 1.800", rating: 4.8, reviews: 12 },
    {
      name: "Pulseira de Ouro Branco",
      image: "/images/product-bracelet.jpg",
      price: "R$ 2.900",
      rating: 5,
      reviews: 31,
    },
    {
      name: "Anel Tiffany Inspired",
      image: "/images/product-diamond-ring.jpg",
      price: "R$ 450",
      rating: 4.9,
      reviews: 89,
    },
    { name: "Corrente Delicada", image: "/images/product-necklace.jpg", price: "R$ 280", rating: 4.8, reviews: 45 },
    { name: "Anel Esmeralda", image: "/images/product-earrings.jpg", price: "R$ 4.200", rating: 5, reviews: 8 },
    { name: "Broche Vintage", image: "/images/product-bracelet.jpg", price: "R$ 1.200", rating: 4.9, reviews: 15 },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-6">Nossas Coleções</h1>
          <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
            Explore nossas coleções cuidadosamente curadas, cada uma representa um nível diferente de sofisticação e
            exclusividade
          </p>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {collections.map((collection) => (
              <div
                key={collection.name}
                className="bg-card rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-8 space-y-4">
                  <h3 className="text-2xl font-light tracking-wide text-foreground">{collection.name}</h3>
                  <p className="text-muted-foreground font-light">{collection.description}</p>
                  <div className="space-y-2 text-sm font-light text-muted-foreground">
                    <p>Produtos: {collection.products}</p>
                    <p>Faixa de preço: {collection.priceRange}</p>
                  </div>
                  <button className="w-full mt-6 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-light tracking-wide hover:opacity-90 transition-opacity">
                    Explorar Coleção
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Products Section */}
      <section className="py-20 px-4 md:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-12 text-center">Todos os Produtos</h2>

          <div className="grid md:grid-cols-4 gap-6">
            {allProducts.map((product, idx) => (
              <div key={idx} className="space-y-4 group cursor-pointer">
                <div className="relative w-full h-80 rounded-lg overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="font-light text-lg text-foreground group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"
                        }`}
                      />
                    ))}
                    <span className="text-xs text-muted-foreground font-light ml-1">({product.reviews})</span>
                  </div>
                  <p className="font-light text-accent pt-2">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
