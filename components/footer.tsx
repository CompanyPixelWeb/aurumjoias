import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-background rounded-full flex items-center justify-center">
                <span className="text-foreground text-sm font-light">A</span>
              </div>
              <span className="font-light text-lg tracking-widest">AURUM</span>
            </div>
            <p className="text-sm font-light opacity-80">
              Joias e semi-joias premium com certificação internacional e garantia vitalícia.
            </p>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-light text-lg tracking-wide">Empresa</h4>
            <ul className="space-y-2 text-sm font-light opacity-80">
              <li>
                <Link href="/about" className="hover:opacity-100 transition-opacity">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:opacity-100 transition-opacity">
                  Contato
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:opacity-100 transition-opacity">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:opacity-100 transition-opacity">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div className="space-y-4">
            <h4 className="font-light text-lg tracking-wide">Coleções</h4>
            <ul className="space-y-2 text-sm font-light opacity-80">
              <li>
                <Link href="/collections/diamonds" className="hover:opacity-100 transition-opacity">
                  Diamantes
                </Link>
              </li>
              <li>
                <Link href="/collections/semi-joias" className="hover:opacity-100 transition-opacity">
                  Semi-Joias
                </Link>
              </li>
              <li>
                <Link href="/collections/personalizadas" className="hover:opacity-100 transition-opacity">
                  Personalizadas
                </Link>
              </li>
              <li>
                <Link href="/collections/vip" className="hover:opacity-100 transition-opacity">
                  VIP Collection
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="font-light text-lg tracking-wide">Suporte</h4>
            <ul className="space-y-2 text-sm font-light opacity-80">
              <li>
                <Link href="/warranty" className="hover:opacity-100 transition-opacity">
                  Garantia
                </Link>
              </li>
              <li>
                <Link href="/maintenance" className="hover:opacity-100 transition-opacity">
                  Manutenção
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:opacity-100 transition-opacity">
                  Devoluções
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:opacity-100 transition-opacity">
                  Privacidade
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm font-light opacity-80">© 2025 Aurum Atelier. Todos os direitos reservados.</p>
          <div className="flex gap-4 text-sm font-light opacity-80">
            <Link href="#" className="hover:opacity-100 transition-opacity">
              Instagram
            </Link>
            <Link href="#" className="hover:opacity-100 transition-opacity">
              Facebook
            </Link>
            <Link href="#" className="hover:opacity-100 transition-opacity">
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
