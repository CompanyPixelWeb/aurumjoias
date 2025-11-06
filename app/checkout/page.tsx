"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { Check, Lock } from "lucide-react"
import { useState } from "react"

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1)

  const steps = [
    { id: 1, name: "Endereço", label: "Endereço de Entrega" },
    { id: 2, name: "Pagamento", label: "Dados de Pagamento" },
    { id: 3, name: "Confirmação", label: "Confirmação do Pedido" },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="pt-32 pb-20 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex justify-between items-center">
              {steps.map((step, idx) => (
                <div key={step.id} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-light ${
                      step.id < currentStep
                        ? "bg-accent text-accent-foreground"
                        : step.id === currentStep
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step.id < currentStep ? <Check className="w-5 h-5" /> : step.id}
                  </div>
                  {idx < steps.length - 1 && (
                    <div className={`flex-1 h-px mx-2 ${step.id < currentStep ? "bg-accent" : "bg-border"}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-3">
              {steps.map((step) => (
                <div key={step.id} className="text-sm font-light text-muted-foreground">
                  {step.label}
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="md:col-span-2">
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-light tracking-tight">Endereço de Entrega</h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-light text-muted-foreground mb-2">Nome Completo</label>
                      <input
                        type="text"
                        placeholder="Seu nome"
                        className="w-full px-4 py-3 border border-border rounded-lg font-light bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-light text-muted-foreground mb-2">Email</label>
                      <input
                        type="email"
                        placeholder="seu@email.com"
                        className="w-full px-4 py-3 border border-border rounded-lg font-light bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-light text-muted-foreground mb-2">CEP</label>
                        <input
                          type="text"
                          placeholder="12345-678"
                          className="w-full px-4 py-3 border border-border rounded-lg font-light bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-light text-muted-foreground mb-2">Rua</label>
                        <input
                          type="text"
                          placeholder="Rua Principal"
                          className="w-full px-4 py-3 border border-border rounded-lg font-light bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-light text-muted-foreground mb-2">Número</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-4 py-3 border border-border rounded-lg font-light bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-sm font-light text-muted-foreground mb-2">Complemento</label>
                        <input
                          type="text"
                          placeholder="Apto, sala, etc"
                          className="w-full px-4 py-3 border border-border rounded-lg font-light bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-light text-muted-foreground mb-2">Cidade</label>
                      <input
                        type="text"
                        placeholder="São Paulo"
                        className="w-full px-4 py-3 border border-border rounded-lg font-light bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => setCurrentStep(2)}
                    className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-light tracking-wide hover:opacity-90 transition-opacity mt-6"
                  >
                    Continuar para Pagamento
                  </button>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-light tracking-tight">Dados de Pagamento</h2>

                  {/* Payment Methods */}
                  <div className="space-y-3">
                    {["Cartão de Crédito", "Pix", "Boleto"].map((method) => (
                      <label
                        key={method}
                        className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/30 transition-colors"
                      >
                        <input
                          type="radio"
                          name="payment"
                          defaultChecked={method === "Cartão de Crédito"}
                          className="w-4 h-4"
                        />
                        <span className="ml-3 font-light">{method}</span>
                      </label>
                    ))}
                  </div>

                  {/* Credit Card Form */}
                  <div className="space-y-4 mt-6">
                    <div>
                      <label className="block text-sm font-light text-muted-foreground mb-2">Número do Cartão</label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 border border-border rounded-lg font-light bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-light text-muted-foreground mb-2">Validade</label>
                        <input
                          type="text"
                          placeholder="MM/AA"
                          className="w-full px-4 py-3 border border-border rounded-lg font-light bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-light text-muted-foreground mb-2">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-4 py-3 border border-border rounded-lg font-light bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-light text-muted-foreground mb-2">Nome do Titular</label>
                      <input
                        type="text"
                        placeholder="Seu Nome Completo"
                        className="w-full px-4 py-3 border border-border rounded-lg font-light bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 mt-6">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="flex-1 border border-border py-3 rounded-lg font-light tracking-wide hover:bg-muted transition-colors"
                    >
                      Voltar
                    </button>
                    <button
                      onClick={() => setCurrentStep(3)}
                      className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg font-light tracking-wide hover:opacity-90 transition-opacity"
                    >
                      Confirmar Pagamento
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6 text-center">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
                      <Check className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <h2 className="text-3xl font-light tracking-tight">Pedido Confirmado!</h2>
                  <p className="text-muted-foreground font-light">
                    Obrigado pela sua compra. Você receberá em breve um email de confirmação com os detalhes do seu
                    pedido.
                  </p>

                  <div className="bg-muted/30 border border-border rounded-lg p-6 text-left space-y-3 mt-8">
                    <h4 className="font-light text-foreground">Número do Pedido: #AU12345</h4>
                    <p className="text-sm text-muted-foreground font-light">
                      Você pode acompanhar sua compra a qualquer momento em "Meus Pedidos"
                    </p>
                  </div>

                  <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-light tracking-wide hover:opacity-90 transition-opacity mt-6">
                    Ir para Página Inicial
                  </button>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="h-fit">
              <div className="border border-border rounded-lg p-6 sticky top-24">
                <h3 className="text-lg font-light tracking-tight mb-6">Resumo do Pedido</h3>

                <div className="space-y-3 mb-6 pb-6 border-b border-border">
                  <div className="flex gap-3">
                    <div className="w-20 h-20 bg-muted rounded-lg flex-shrink-0 flex items-center justify-center">
                      <div className="w-8 h-8 bg-accent/20 rounded-full"></div>
                    </div>
                    <div className="flex-1 text-sm">
                      <p className="font-light text-foreground">Anel Solitário</p>
                      <p className="text-muted-foreground font-light">Quantidade: 1</p>
                      <p className="font-light text-accent">R$ 3.500,00</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pb-6 border-b border-border">
                  <div className="flex justify-between text-sm font-light">
                    <span>Subtotal</span>
                    <span>R$ 3.500,00</span>
                  </div>
                  <div className="flex justify-between text-sm font-light">
                    <span>Frete</span>
                    <span className="text-accent">Grátis</span>
                  </div>
                </div>

                <div className="flex justify-between text-lg font-light mb-4">
                  <span>Total</span>
                  <span className="text-accent">R$ 3.500,00</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground font-light mb-4">
                  <Lock className="w-4 h-4" />
                  <span>Pagamento 100% seguro</span>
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
