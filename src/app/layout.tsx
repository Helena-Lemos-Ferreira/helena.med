// src/app/layout.tsx
import './globals.css'
import Link from 'next/link'
import { SITE } from '@/lib/constants'

export const metadata = {
  title: `${SITE.nome} - ${SITE.titulo}`,
  description: `Portfólio acadêmico e profissional de ${SITE.nome}, estudante de medicina na ${SITE.instituicao}. Acompanhe minha jornada médica, trabalhos acadêmicos e experiências.`,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || `https://${SITE.dominio}`),
  openGraph: { 
    title: `${SITE.nome} - ${SITE.titulo}`, 
    description: `Portfólio médico de ${SITE.nome}`, 
    url: '/', 
    type: 'website',
    siteName: SITE.dominio
  },
  keywords: ['medicina', 'estudante medicina', 'portfólio médico', 'helena lemos', 'uni-facef'],
  authors: [{ name: SITE.nome }],
  creator: SITE.nome,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <header className="header">
          <div className="container">
            <div className="header">
              <div className="brand">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <img 
                      src="/helena-logo.svg" 
                      alt="Dr. Helena Logo" 
                      style={{ 
                        width: '100%', 
                        height: '100%',
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                      }}
                    />
                  </div>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '1.25rem', color: 'var(--unifacef-blue)' }}>
                      {SITE.nome}
                    </div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 400, color: 'var(--text-secondary)' }}>
                      {SITE.titulo} • {SITE.instituicao}
                    </div>
                  </div>
                </div>
              </div>
              <nav className="nav">
                <Link href="/" style={{ color: 'var(--text)', fontWeight: '500' }}>Início</Link>
                <Link href="/timeline" style={{ color: 'var(--text)', fontWeight: '500' }}>Timeline</Link>
                <Link href="/rotina" style={{ color: 'var(--text)', fontWeight: '500' }}>Rotina</Link>
                <Link href="/trabalhos" style={{ color: 'var(--text)', fontWeight: '500' }}>Trabalhos</Link>
                <Link href="/galeria" style={{ color: 'var(--text)', fontWeight: '500' }}>Galeria</Link>
                {/** Botão Painel Admin removido conforme solicitado. Rota /admin permanece acessível. */}
              </nav>
            </div>
          </div>
        </header>
        
        <main className="container fade-in">
          {children}
        </main>
        
        <footer className="footer">
          <div className="container">
            <div className="grid cols-3">
              <div>
                <h4>Contato</h4>
                <p>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </p>
              </div>
              <div>
                <h4>Redes Sociais</h4>
                <div className="section-horizontal" style={{ gap: '12px' }}>
                  <a href={SITE.instagram} target="_blank" className="badge">Instagram</a>
                  <a href={SITE.linkedin} target="_blank" className="badge primary">LinkedIn</a>
                </div>
              </div>
              <div>
                <h4>Status Acadêmico</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                  <span className="badge medical" style={{ fontSize: '10px' }}>Em formação</span>
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'center', marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
              <p>&copy; 2024 {SITE.nome}. Todos os direitos reservados.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}