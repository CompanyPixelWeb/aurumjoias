"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { Heart, Trash2 } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Anel Solitário Diamante", price: 3500, quantity: 1, image: "Ring" },
    { id: 2, name: "Colar em Ouro Rosé", price: 2100, quantity: 1, image: "Necklace" },
  ])

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity > 0) {
      setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
    }
  }

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const shipping = subtotal > 1000 ? 0 : 150
  const total = subtotal + shipping

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="pt-32 pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-12">Seu Carrinho</h1>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="md:col-span-2">
              {cartItems.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-2xl font-light text-muted-foreground mb-6">Seu carrinho está vazio</p>
                  <Link href="/collections">
                    <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-light tracking-wide hover:opacity-90 transition-opacity">
                      Continuar Comprando
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-6 border border-border rounded-lg p-6">
                      {/* Product Image */}
                      <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                        <div className="w-16 h-16 bg-accent/20 rounded-full"></div>
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 space-y-4">
                        <div>
                          <h3 className="text-lg font-light text-foreground">{item.name}</h3>
                          <p className="text-sm text-muted-foreground font-light">Tamanho: 16</p>
                        </div>

                        {/* Quantity */}
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-muted-foreground font-light">QTD:</span>
                          <div className="flex items-center border border-border rounded-lg">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="px-3 py-1 font-light hover:bg-muted transition-colors"
                            >
                              −
                            </button>
                            <span className="px-4 py-1 font-light">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-3 py-1 font-light hover:bg-muted transition-colors"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Price and Actions */}
                      <div className="text-right space-y-4">
                        <div>
                          <p className="text-sm text-muted-foreground font-light mb-1">Preço Unitário</p>
                          <p className="text-xl font-light text-foreground">R$ {item.price.toLocaleString("pt-BR")}</p>
                        </div>

                        <div className="pt-4 space-y-2">
                          <button className="w-full flex items-center justify-center gap-2 text-sm text-muted-foreground font-light hover:text-primary transition-colors py-2">
                            <Heart className="w-4 h-4" /> Salvar
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="w-full flex items-center justify-center gap-2 text-sm text-muted-foreground font-light hover:text-accent transition-colors py-2"
                          >
                            <Trash2 className="w-4 h-4" /> Remover
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="h-fit">
              <div className="border border-border rounded-lg p-8 space-y-6 sticky top-24">
                <h2 className="text-2xl font-light tracking-tight">Resumo do Pedido</h2>

                <div className="space-y-3 border-b border-border pb-6">
                  <div className="flex justify-between text-sm font-light">
                    <span>Subtotal</span>
                    <span>R$ {subtotal.toLocaleString("pt-BR")}</span>
                  </div>
                  <div className="flex justify-between text-sm font-light">
                    <span>Frete</span>
                    <span className={shipping === 0 ? "text-accent" : ""}>
                      {shipping === 0 ? "Grátis" : `R$ ${shipping}`}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-lg">
                    <span className="font-light">Total</span>
                    <span className="font-light text-accent">R$ {total.toLocaleString("pt-BR")}</span>
                  </div>
                  <p className="text-xs text-muted-foreground font-light">ou em até 24x sem juros</p>
                </div>

                <button className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-light tracking-wide hover:opacity-90 transition-opacity">
                  Ir para Checkout
                </button>

                <button className="w-full border border-border py-3 rounded-lg font-light tracking-wide hover:bg-muted transition-colors">
                  Continuar Comprando
                </button>

                {/* Trust Badges */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <div className="flex gap-2 text-xs font-light text-muted-foreground">
                    <span>✓</span>
                    <span>Garantia vitalícia em todas as joias</span>
                  </div>
                  <div className="flex gap-2 text-xs font-light text-muted-foreground">
                    <span>✓</span>
                    <span>Certificado de autenticidade incluído</span>
                  </div>
                  <div className="flex gap-2 text-xs font-light text-muted-foreground">
                    <span>✓</span>
                    <span>Devolução gratuita em 30 dias</span>
                  </div>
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
