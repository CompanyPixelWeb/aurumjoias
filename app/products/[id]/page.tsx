"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import { Star, Heart, Share2, ShoppingCart, Check, Zap } from "lucide-react"
import { useState } from "react"

export default function ProductPage() {
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="pt-32 pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="relative w-full h-96 md:h-[600px] rounded-lg overflow-hidden">
                <Image
                  src="/images/product-diamond-ring.jpg"
                  alt="Anel Solitário Diamante"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[
                  "/images/product-diamond-ring.jpg",
                  "/images/product-necklace.jpg",
                  "/images/product-bracelet.jpg",
                  "/images/product-earrings.jpg",
                ].map((img, idx) => (
                  <div
                    key={idx}
                    className="relative h-24 rounded-lg overflow-hidden cursor-pointer hover:border-2 hover:border-primary transition-all"
                  >
                    <Image
                      src={img || "/placeholder.svg"}
                      alt={`Product view ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-light tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full">
                    DESTAQUE
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-4">Anel Solitário Diamante</h1>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground font-light">(127 avaliações)</span>
                </div>
              </div>

              {/* Specifications */}
              <div className="space-y-4 border-y border-border py-8">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground font-light tracking-widest mb-1">MATERIAL</p>
                    <p className="font-light text-foreground">Ouro 18K Branco</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-light tracking-widest mb-1">DIAMANTE</p>
                    <p className="font-light text-foreground">1.5 CT (Vvs1)</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-light tracking-widest mb-1">CERTIFICADO</p>
                    <p className="font-light text-foreground">GIA</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-light tracking-widest mb-1">TAMANHO</p>
                    <p className="font-light text-foreground">12 a 26</p>
                  </div>
                </div>
              </div>

              {/* Price and Actions */}
              <div className="space-y-6">
                <div>
                  <p className="text-xs text-muted-foreground font-light tracking-widest mb-2">PREÇO</p>
                  <p className="text-5xl font-light text-accent">R$ 3.500,00</p>
                  <p className="text-sm text-muted-foreground font-light mt-2">ou em até 24x de R$ 145,83 sem juros</p>
                </div>

                {/* Size Selection */}
                <div>
                  <p className="text-sm font-light tracking-wide mb-3">TAMANHO DO ANEL</p>
                  <div className="grid grid-cols-6 gap-2">
                    {["12", "14", "16", "18", "20", "22"].map((size) => (
                      <button
                        key={size}
                        className="py-2 border border-border rounded-lg font-light hover:border-primary hover:text-primary transition-colors"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-4">
                  <p className="text-sm font-light tracking-wide">QUANTIDADE</p>
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 font-light hover:bg-muted transition-colors"
                    >
                      −
                    </button>
                    <span className="px-4 py-2 font-light">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 font-light hover:bg-muted transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Add to Cart */}
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className="border border-border rounded-lg py-3 font-light hover:bg-muted transition-colors flex items-center justify-center gap-2"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? "fill-accent text-accent" : ""}`} />
                  </button>
                  <button className="border border-border rounded-lg py-3 font-light hover:bg-muted transition-colors flex items-center justify-center gap-2">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="col-span-1 md:col-span-1 bg-primary text-primary-foreground rounded-lg py-3 font-light hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    <ShoppingCart className="w-5 h-5" /> Carrinho
                  </button>
                </div>

                {/* Benefits */}
                <div className="space-y-3 pt-4">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-light text-foreground">Certificado Autêntico</p>
                      <p className="text-sm text-muted-foreground font-light">GIA certificate included</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-light text-foreground">Garantia Vitalícia</p>
                      <p className="text-sm text-muted-foreground font-light">Proteção completa da sua joia</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-light text-foreground">Frete Grátis</p>
                      <p className="text-sm text-muted-foreground font-light">Para compras acima de R$ 1.000</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="border-t border-border pt-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-light tracking-tight mb-4">Descrição</h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Este exquisito anel solitário apresenta um diamante certificado de 1.5 quilates em ouro branco 18K.
                  Cada aspecto foi cuidadosamente criado para realçar a beleza natural da gema. O design atemporal torna
                  esta uma peça verdadeiramente especial que será apreciada por gerações.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-light tracking-tight mb-4">Avaliações</h3>
                <div className="space-y-4">
                  {[1, 2].map((review) => (
                    <div key={review} className="border border-border p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-accent text-accent" />
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground font-light">Há 2 meses</p>
                      </div>
                      <p className="font-light mb-2">Avaliação Excelente</p>
                      <p className="text-sm text-muted-foreground font-light">
                        Joia absolutamente lindíssima, chegou bem embalada e no prazo. Recomendo!
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
