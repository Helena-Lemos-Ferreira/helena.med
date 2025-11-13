// src/app/areas-interesse/[slug]/page.tsx
import { createClientServer } from '@/lib/supabaseServer'
import { notFound } from 'next/navigation'
import Link from 'next/link'

type Props = {
  params: { slug: string }
}

export default async function AreaInteressePage({ params }: Props) {
  const supabase = createClientServer()
  
  // Buscar a área de interesse pelo slug
  const { data: area, error } = await supabase
    .from('areas_interesse')
    .select('*')
    .eq('slug', params.slug)
    .eq('ativo', true)
    .single()

  if (error || !area) {
    notFound()
  }

  // Buscar trabalhos relacionados a esta área (se houver tags correspondentes)
  const { data: trabalhos } = await supabase
    .from('trabalhos')
    .select('*')
    .ilike('tags', `%${area.titulo}%`)
    .order('created_at', { ascending: false })
    .limit(6)

  return (
    <div style={{ paddingTop: '40px' }}>
      {/* Breadcrumb */}
      <nav style={{ 
        marginBottom: '32px',
        fontSize: '0.9rem',
        color: 'var(--text-secondary)'
      }}>
        <Link href="/" style={{ color: 'var(--unifacef-green)', textDecoration: 'none' }}>
          Início
        </Link>
        <span style={{ margin: '0 8px' }}>›</span>
        <span>Áreas de Interesse</span>
        <span style={{ margin: '0 8px' }}>›</span>
        <span style={{ color: 'var(--unifacef-blue)', fontWeight: '600' }}>
          {area.titulo}
        </span>
      </nav>

      {/* Header da Área */}
      <section className="card card-medical" style={{ marginBottom: '40px', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 24px' }}>
          <div style={{ 
            fontSize: '4rem', 
            marginBottom: '24px',
            color: 'var(--unifacef-blue)'
          }}>
            🔬
          </div>
          
          <h1 style={{ 
            fontSize: '2.5rem',
            fontWeight: '700',
            color: 'var(--unifacef-blue)',
            marginBottom: '16px',
            lineHeight: '1.2'
          }}>
            {area.titulo}
          </h1>
          
          {area.descricao && (
            <p style={{ 
              fontSize: '1.2rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.6',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              {area.descricao}
            </p>
          )}
        </div>
      </section>

      {/* Conteúdo Principal */}
      <div className="grid-2" style={{ gap: '32px', marginBottom: '40px' }}>
        {/* Informações Gerais */}
        <section className="card">
          <h2 style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            marginBottom: '24px',
            color: 'var(--unifacef-blue)',
            fontSize: '1.8rem',
            fontWeight: '600'
          }}>
            📚 Sobre {area.titulo}
          </h2>
          
          <div style={{ lineHeight: '1.8', color: 'var(--text-secondary)' }}>
            {area.descricao ? (
              <p style={{ marginBottom: '24px', fontSize: '1.1rem' }}>
                {area.descricao}
              </p>
            ) : (
              <p style={{ marginBottom: '24px', fontSize: '1.1rem' }}>
                Esta é uma área de grande interesse na medicina, com aplicações práticas 
                importantes para o diagnóstico, tratamento e compreensão das condições de saúde.
              </p>
            )}
            
            <div style={{ 
              background: 'var(--unifacef-light-blue)',
              padding: '20px',
              borderRadius: '8px',
              border: '2px solid var(--unifacef-blue)'
            }}>
              <h3 style={{ 
                color: 'var(--unifacef-blue)',
                marginBottom: '12px',
                fontSize: '1.2rem'
              }}>
                💡 Importância na Medicina
              </h3>
              <p>
                O estudo de <strong>{area.titulo}</strong> é fundamental para a formação médica, 
                proporcionando conhecimentos essenciais que serão aplicados na prática clínica 
                e no cuidado aos pacientes.
              </p>
            </div>
          </div>
        </section>

        {/* Trabalhos Relacionados */}
        <section className="card">
          <h2 style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            marginBottom: '24px',
            color: 'var(--unifacef-blue)',
            fontSize: '1.8rem',
            fontWeight: '600'
          }}>
            📄 Trabalhos Relacionados
          </h2>
          
          {trabalhos && trabalhos.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {trabalhos.map((trabalho) => (
                <div key={trabalho.id} className="item-card">
                  <h4 style={{ 
                    color: 'var(--unifacef-blue)',
                    marginBottom: '8px',
                    fontSize: '1.1rem'
                  }}>
                    {trabalho.titulo}
                  </h4>
                  
                  {trabalho.resumo && (
                    <p style={{ 
                      color: 'var(--text-secondary)',
                      fontSize: '0.9rem',
                      marginBottom: '12px',
                      lineHeight: '1.5'
                    }}>
                      {trabalho.resumo.length > 150 
                        ? `${trabalho.resumo.substring(0, 150)}...`
                        : trabalho.resumo
                      }
                    </p>
                  )}
                  
                  <div style={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: '8px',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)'
                  }}>
                    {trabalho.autores && (
                      <span>👤 {trabalho.autores}</span>
                    )}
                    {trabalho.orientador && (
                      <span>🎓 {trabalho.orientador}</span>
                    )}
                  </div>
                </div>
              ))}
              
              <Link 
                href="/trabalhos" 
                className="btn secondary"
                style={{ alignSelf: 'flex-start', marginTop: '8px' }}
              >
                Ver Todos os Trabalhos →
              </Link>
            </div>
          ) : (
            <div style={{ 
              textAlign: 'center', 
              padding: '40px 20px',
              color: 'var(--text-muted)'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📄</div>
              <p>Ainda não há trabalhos publicados nesta área.</p>
              <p style={{ fontSize: '0.9rem' }}>
                Confira a seção de trabalhos para ver todas as publicações.
              </p>
              <Link 
                href="/trabalhos" 
                className="btn secondary"
                style={{ marginTop: '16px' }}
              >
                Ver Todos os Trabalhos
              </Link>
            </div>
          )}
        </section>
      </div>

      {/* Áreas Relacionadas */}
      <section className="card" style={{ marginBottom: '40px' }}>
        <h2 style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px', 
          marginBottom: '24px',
          color: 'var(--unifacef-blue)',
          fontSize: '1.8rem',
          fontWeight: '600'
        }}>
          🔗 Outras Áreas de Interesse
        </h2>
        
        <AreasRelacionadas areaAtual={area.slug} />
      </section>

      {/* Call to Action */}
      <section className="card" style={{ 
        background: 'linear-gradient(135deg, var(--unifacef-light-blue) 0%, var(--unifacef-light-green) 100%)',
        border: '2px solid var(--unifacef-blue)',
        textAlign: 'center'
      }}>
        <h2 style={{ 
          color: 'var(--unifacef-blue)',
          marginBottom: '16px',
          fontSize: '1.8rem'
        }}>
          💬 Interessado em Saber Mais?
        </h2>
        <p style={{ 
          color: 'var(--text-secondary)',
          marginBottom: '24px',
          fontSize: '1.1rem'
        }}>
          Entre em contato para discutir sobre {area.titulo} ou outras áreas da medicina.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/#contato" className="btn primary">
            📧 Entrar em Contato
          </Link>
          <Link href="/" className="btn secondary">
            🏠 Voltar ao Início
          </Link>
        </div>
      </section>
    </div>
  )
}

// Componente para áreas relacionadas
async function AreasRelacionadas({ areaAtual }: { areaAtual: string }) {
  const supabase = createClientServer()
  
  const { data: outrasAreas } = await supabase
    .from('areas_interesse')
    .select('titulo, slug')
    .eq('ativo', true)
    .neq('slug', areaAtual)
    .order('ordem', { ascending: true })
    .limit(4)

  if (!outrasAreas || outrasAreas.length === 0) {
    return (
      <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>
        Explore outras seções do site para conhecer mais sobre meu trabalho.
      </p>
    )
  }

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px'
    }}>
      {outrasAreas.map((area) => (
        <Link
          key={area.slug}
          href={`/areas-interesse/${area.slug}`}
          className="badge medical"
          style={{
            display: 'block',
            textAlign: 'center',
            padding: '16px',
            textDecoration: 'none',
            fontSize: '1rem',
            transition: 'all 0.3s ease'
          }}
        >
          {area.titulo}
        </Link>
      ))}
    </div>
  )
}

// Gerar metadata dinâmica para SEO
export async function generateMetadata({ params }: Props) {
  const supabase = createClientServer()
  
  const { data: area } = await supabase
    .from('areas_interesse')
    .select('titulo, descricao')
    .eq('slug', params.slug)
    .eq('ativo', true)
    .single()

  if (!area) {
    return {
      title: 'Área não encontrada',
    }
  }

  return {
    title: `${area.titulo} - Helena Lemos Ferreira`,
    description: area.descricao || `Conheça mais sobre ${area.titulo} e sua importância na medicina.`,
  }
}