// src/app/page.tsx (Home)
import { createClientServer } from '@/lib/supabaseServer'
import { SITE } from '@/lib/constants'
import Carousel from './components/Carousel'
import InterestButton from '@/components/InterestButton'

export default async function Home() {
  const supabase = createClientServer()
  const { data: perfil } = await supabase.from('perfis').select('*').limit(1).single()
  
  // Buscar imagens para o carrossel (categoria 'Carrossel' ou todas se não houver categoria específica)
  const { data: imagensCarrossel } = await supabase
    .from('imagens')
    .select('url')
    .eq('categoria', 'Carrossel')
    .order('ordem', { ascending: true })
  
  // Se não houver imagens específicas do carrossel, usar as primeiras 3 imagens da galeria
  const { data: imagensGerais } = await supabase
    .from('imagens')
    .select('url')
    .order('ordem', { ascending: true })
    .limit(3)
  
  const imagensParaCarrossel = imagensCarrossel && imagensCarrossel.length > 0 
    ? imagensCarrossel.map(img => img.url)
    : imagensGerais?.map(img => img.url) || [
        '/carousel/medicina-1.svg',
        '/carousel/medicina-2.svg',
        '/carousel/medicina-3.svg'
      ]

  // Buscar áreas de interesse do banco de dados
  const { data: areasInteresse } = await supabase
    .from('areas_interesse')
    .select('id, titulo, slug, descricao')
    .eq('ativo', true)
    .order('ordem', { ascending: true })
  
  // Como Helena é estudante, só mostra áreas se houver dados no banco
  // Caso contrário, mostra uma mensagem apropriada para estudante
  const especialidades = areasInteresse && areasInteresse.length > 0 
    ? areasInteresse 
    : []

  return (
    <div style={{ paddingTop: '40px' }}>
      {/* Hero Section - Much more compact */}
      <section className="card card-medical" style={{ marginBottom: '32px', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '24px 16px' }}>
          {/* Smaller Logo */}
          <div style={{ 
            width: '70px', 
            height: '70px', 
            margin: '0 auto 16px auto',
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
                filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.12))'
              }}
            />
          </div>
          <h1 style={{ 
            marginBottom: '8px', 
            background: 'var(--gradient-primary)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            fontSize: '2rem',
            fontWeight: '700',
            lineHeight: '1.2'
          }}>
            {perfil?.nome || SITE.nome}
          </h1>
          <p style={{ 
            fontSize: '1.1rem', 
            marginBottom: '8px', 
            color: 'var(--unifacef-blue)',
            fontWeight: '600'
          }}>
            {perfil?.headline || SITE.titulo}
          </p>
          <p style={{ 
            fontSize: '0.95rem', 
            lineHeight: '1.5', 
            marginBottom: '16px',
            color: 'var(--text-secondary)',
            maxWidth: '500px',
            margin: '0 auto 16px auto'
          }}>
            {perfil?.bio || 'Bem-vindo(a) ao meu espaço acadêmico e profissional. Aqui você encontrará minha jornada na medicina, trabalhos acadêmicos, experiências e muito mais.'}
          </p>
          <div className="section-horizontal" style={{ justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <a href={SITE.instagram} target="_blank" className="badge" style={{ 
              background: 'linear-gradient(135deg, #E4405F 0%, #C13584 100%)',
              padding: '8px 14px',
              fontSize: '12px',
              borderRadius: '8px'
            }}>
              📱 Instagram
            </a>
            <a href={SITE.linkedin} target="_blank" className="badge primary" style={{ 
              padding: '8px 14px',
              fontSize: '12px',
              borderRadius: '8px'
            }}>
              💼 LinkedIn
            </a>
            {perfil?.cv_url && (
              <a href={perfil.cv_url} target="_blank" className="badge medical" style={{ 
                padding: '8px 14px',
                fontSize: '12px',
                borderRadius: '8px'
              }}>
                📄 Baixar CV
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Image Carousel */}
      <section style={{ marginBottom: '40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ 
            marginBottom: '32px', 
            textAlign: 'center',
            color: 'var(--unifacef-blue)',
            fontSize: '2.5rem',
            fontWeight: '700'
          }}>
            Medicina em Foco
          </h2>
          <Carousel 
            images={imagensParaCarrossel}
          />
        </div>
      </section>

      {/* Academic Information - More Compact */}
      <section className="card" style={{ marginBottom: '40px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '24px 20px' }}>
          <h2 style={{ 
            marginBottom: '20px', 
            textAlign: 'center',
            color: 'var(--unifacef-blue)',
            fontSize: '1.75rem',
            fontWeight: '700'
          }}>
            Informações Acadêmicas
          </h2>
          <div className="grid-2" style={{ gap: '16px' }}>
            <div style={{ 
              background: 'var(--unifacef-light-blue)', 
              padding: '16px', 
              borderRadius: '10px',
              border: '2px solid var(--unifacef-blue)',
              textAlign: 'center'
            }}>
              <h3 style={{ 
                marginBottom: '8px', 
                color: 'var(--unifacef-blue)',
                fontSize: '1.1rem',
                fontWeight: '600'
              }}>
                Período Atual
              </h3>
              <p style={{ 
                fontSize: '1.5rem', 
                fontWeight: '700', 
                color: 'var(--unifacef-blue)',
                marginBottom: '4px'
              }}>
                {perfil?.semestre || SITE.semestre}
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                Período
              </p>
            </div>
            <div style={{ 
              background: 'var(--unifacef-light-green)', 
              padding: '16px', 
              borderRadius: '10px',
              border: '2px solid var(--unifacef-green)',
              textAlign: 'center'
            }}>
              <h3 style={{ 
                marginBottom: '8px', 
                color: 'var(--unifacef-green)',
                fontSize: '1.1rem',
                fontWeight: '600'
              }}>
                Curso
              </h3>
              <p style={{ 
                fontSize: '1rem', 
                fontWeight: '600', 
                color: 'var(--unifacef-green)',
                marginBottom: '4px'
              }}>
                {perfil?.curso || 'Medicina'}
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                {perfil?.universidade || SITE.instituicao}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Areas de Interesse e Contato */}
      <div className="grid-2" style={{ gap: '32px', marginBottom: '40px' }}>
        {/* Especialidades de Interesse */}
        <section className="card">
          <h3 style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            marginBottom: '24px',
            color: 'var(--unifacef-blue)',
            fontSize: '1.5rem',
            fontWeight: '600'
          }}>
            🔬 Áreas de Interesse
          </h3>
          {especialidades.length > 0 ? (
            <div className="badges-container">
              {especialidades.map((especialidade, index) => (
                <InterestButton
                  key={index}
                  titulo={especialidade.titulo}
                  slug={especialidade.slug}
                />
              ))}
            </div>
          ) : (
            <div style={{ 
              textAlign: 'center', 
              padding: '32px 20px',
              color: 'var(--text-muted)',
              background: 'var(--unifacef-light-blue)',
              borderRadius: '8px',
              border: '2px solid var(--unifacef-blue)'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🎓</div>
              <h4 style={{ 
                color: 'var(--unifacef-blue)', 
                marginBottom: '12px',
                fontSize: '1.2rem',
                fontWeight: '600'
              }}>
                Em Formação
              </h4>
              <p style={{ marginBottom: '8px', fontSize: '1rem' }}>
                Como estudante de medicina, estou explorando diferentes áreas para descobrir minhas especialidades de interesse.
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Acompanhe minha jornada acadêmica para conhecer as áreas que mais me interessam!
              </p>
            </div>
          )}
        </section>

        {/* Contato */}
        <section className="card">
          <h3 style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            marginBottom: '24px',
            color: 'var(--unifacef-blue)',
            fontSize: '1.5rem',
            fontWeight: '600'
          }}>
            📧 Contato
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <strong style={{ color: 'var(--unifacef-blue)' }}>Email:</strong>
              <p style={{ marginTop: '4px' }}>
                <a href={`mailto:${perfil?.email_contato || SITE.email}`} style={{ 
                  color: 'var(--unifacef-green)',
                  textDecoration: 'none'
                }}>
                  {perfil?.email_contato || SITE.email}
                </a>
              </p>
            </div>
            <div>
              <strong style={{ color: 'var(--unifacef-blue)' }}>Website:</strong>
              <p style={{ marginTop: '4px', color: 'var(--text-secondary)' }}>
                {SITE.dominio}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Seção de Navegação Rápida */}
      <section className="card" style={{ 
        background: 'linear-gradient(135deg, var(--unifacef-light-blue) 0%, var(--unifacef-light-green) 100%)',
        border: '2px solid var(--unifacef-blue)',
        marginBottom: '40px'
      }}>
        <h3 style={{ 
          textAlign: 'center', 
          marginBottom: '32px',
          color: 'var(--unifacef-blue)',
          fontSize: '2rem',
          fontWeight: '700'
        }}>
          🚀 Explore Meu Portfólio
        </h3>
        <div className="grid cols-4" style={{ gap: '24px' }}>
          <a href="/timeline" className="card" style={{ 
            textAlign: 'center', 
            textDecoration: 'none', 
            transition: 'all 0.3s ease',
            background: 'white',
            border: '2px solid var(--unifacef-blue)',
            padding: '24px'
          }}>
            <div style={{ 
              fontSize: '3rem', 
              marginBottom: '12px',
              color: 'var(--unifacef-blue)'
            }}>📅</div>
            <h4 style={{ 
              color: 'var(--unifacef-blue)',
              marginBottom: '8px',
              fontSize: '1.25rem',
              fontWeight: '600'
            }}>Timeline</h4>
            <p style={{ 
              fontSize: '0.9rem',
              color: 'var(--text-secondary)'
            }}>Minha jornada acadêmica</p>
          </a>
          <a href="/rotina" className="card" style={{ 
            textAlign: 'center', 
            textDecoration: 'none', 
            transition: 'all 0.3s ease',
            background: 'white',
            border: '2px solid var(--unifacef-green)',
            padding: '24px'
          }}>
            <div style={{ 
              fontSize: '3rem', 
              marginBottom: '12px',
              color: 'var(--unifacef-green)'
            }}>⏰</div>
            <h4 style={{ 
              color: 'var(--unifacef-green)',
              marginBottom: '8px',
              fontSize: '1.25rem',
              fontWeight: '600'
            }}>Rotina</h4>
            <p style={{ 
              fontSize: '0.9rem',
              color: 'var(--text-secondary)'
            }}>Organização diária</p>
          </a>
          <a href="/trabalhos" className="card" style={{ 
            textAlign: 'center', 
            textDecoration: 'none', 
            transition: 'all 0.3s ease',
            background: 'white',
            border: '2px solid var(--unifacef-blue)',
            padding: '24px'
          }}>
            <div style={{ 
              fontSize: '3rem', 
              marginBottom: '12px',
              color: 'var(--unifacef-blue)'
            }}>📚</div>
            <h4 style={{ 
              color: 'var(--unifacef-blue)',
              marginBottom: '8px',
              fontSize: '1.25rem',
              fontWeight: '600'
            }}>Trabalhos</h4>
            <p style={{ 
              fontSize: '0.9rem',
              color: 'var(--text-secondary)'
            }}>Projetos acadêmicos</p>
          </a>
          <a href="/galeria" className="card" style={{ 
            textAlign: 'center', 
            textDecoration: 'none', 
            transition: 'all 0.3s ease',
            background: 'white',
            border: '2px solid var(--unifacef-green)',
            padding: '24px'
          }}>
            <div style={{ 
              fontSize: '3rem', 
              marginBottom: '12px',
              color: 'var(--unifacef-green)'
            }}>🖼️</div>
            <h4 style={{ 
              color: 'var(--unifacef-green)',
              marginBottom: '8px',
              fontSize: '1.25rem',
              fontWeight: '600'
            }}>Galeria</h4>
            <p style={{ 
              fontSize: '0.9rem',
              color: 'var(--text-secondary)'
            }}>Momentos especiais</p>
          </a>
        </div>
      </section>
    </div>
  )
}