import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import { Award, Shield, Heart, Sparkles } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-6">Nossa História</h1>
            <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
              Desde 2010, Aurum Atelier dedica-se à criação de joias que transcendem tendências e celebram momentos
              especiais
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden">
              <Image src="/images/about-brand.jpg" alt="Aurum Atelier jewelry workshop" fill className="object-cover" />
            </div>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                Fundada por uma família com mais de 30 anos de experiência no mercado de joias de luxo, Aurum Atelier
                nasceu da paixão por criar peças únicas que combinem tradição, inovação e excelência artesanal.
              </p>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                Cada joia é meticulosamente criada por mestres ourives, utilizando apenas os melhores materiais e gemas
                certificadas internacionalmente. Nossa missão é tornar o luxo acessível sem comprometer a qualidade ou a
                exclusividade.
              </p>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                Acreditamos que uma joia não é apenas um acessório, mas um símbolo de memória, amor e celebração que
                será apreciado por gerações.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 px-4 md:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-12 text-center">Nossos Valores</h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Excelência",
                description:
                  "Qualidade incomparável em cada detalhe, desde a seleção de materiais até o acabamento final",
              },
              {
                icon: Shield,
                title: "Confiança",
                description:
                  "Certificação internacional, garantia vitalícia e transparência total em todas as transações",
              },
              {
                icon: Heart,
                title: "Dedicação",
                description: "Comprometidos com o atendimento excepcional e a satisfação de cada cliente",
              },
              {
                icon: Sparkles,
                title: "Inovação",
                description: "Designs contemporâneos que respeitam a tradição joalheira e abraçam o futuro",
              },
            ].map((value) => (
              <div key={value.title} className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
                    <value.icon className="w-8 h-8 text-accent" />
                  </div>
                </div>
                <h3 className="text-xl font-light tracking-wide text-foreground">{value.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Trust */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-12 text-center">
            Certificações e Garantias
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "Certificação GIA",
                description:
                  "Todas as gemas e diamantes possuem certificado do Gemological Institute of America, garantindo autenticidade e qualidade",
              },
              {
                title: "Garantia Vitalícia",
                description:
                  "Proteção completa contra defeitos de fabricação e fragilidades estruturais por toda a vida útil da joia",
              },
              {
                title: "Manutenção Grátis",
                description:
                  "Limpeza profissional, polimento e revisão técnica sem custo adicional sempre que necessário",
              },
            ].map((cert) => (
              <div key={cert.title} className="bg-card border border-border rounded-lg p-8 space-y-4">
                <div className="w-12 h-12 bg-accent/20 rounded-full"></div>
                <h3 className="text-xl font-light tracking-wide text-foreground">{cert.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">{cert.description}</p>
              </div>
            ))}
          </div>

          {/* Warranty Details */}
          <div className="bg-primary/5 border border-border rounded-lg p-12">
            <h3 className="text-2xl font-light tracking-wide mb-6 text-foreground">O que sua Garantia Cobre</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Defeitos de fabricação e costura",
                "Fragilidades estruturais ou rachados",
                "Perda de gemas por defeito do engaste",
                "Desbotamento ou deterioração da superfície",
                "Problemas com fecho de pulseiras ou colares",
                "Substituição de gemas soltas",
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-accent"></div>
                  </div>
                  <p className="font-light text-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 md:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-12 text-center">Nosso Equipe</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Isabel Ferreira",
                role: "Fundadora & Design Director",
                bio: "Com 30 anos de experiência, Isabel lidera a visão criativa de Aurum Atelier",
                image: "/images/team-member-1.jpg",
              },
              {
                name: "Marco Antonio",
                role: "Master Joalheiro",
                bio: "Especialista em técnicas tradicionais de ourivesaria com prêmios internacionais",
                image: "/images/team-member-2.jpg",
              },
              {
                name: "Sofia Oliveira",
                role: "Especialista em Gemas",
                bio: "Certificada GIA com expertise em seleção e avaliação de gemas raras",
                image: "/images/team-member-3.jpg",
              },
            ].map((member) => (
              <div key={member.name} className="text-center space-y-4">
                <div className="relative w-full h-80 rounded-lg overflow-hidden">
                  <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                </div>
                <h3 className="text-xl font-light tracking-wide text-foreground">{member.name}</h3>
                <p className="text-accent font-light text-sm">{member.role}</p>
                <p className="text-muted-foreground font-light leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight">Quer conhecer nossa história pessoalmente?</h2>
          <p className="text-lg text-muted-foreground font-light">
            Visite nossa boutique ou agende uma consultoria com nossos especialistas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-light tracking-wide hover:opacity-90 transition-opacity">
              Agendar Consulta
            </button>
            <button className="px-8 py-3 border border-border text-foreground rounded-lg font-light tracking-wide hover:bg-muted transition-colors">
              Visitar Boutique
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
