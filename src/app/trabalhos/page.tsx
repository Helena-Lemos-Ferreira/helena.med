// src/app/trabalhos/page.tsx
'use client'
import { createClientBrowser } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'

export default function TrabalhosPage() {
  const [trabalhos, setTrabalhos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [passwordModal, setPasswordModal] = useState<{show: boolean, trabalhoId: number | null}>({show: false, trabalhoId: null})
  const [password, setPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [downloading, setDownloading] = useState(false)

  const supabase = createClientBrowser()

  useEffect(() => {
    async function fetchTrabalhos() {
      try {
        const { data, error } = await supabase
          .from('trabalhos')
          .select('*')
          .order('ordem', { ascending: true })
        
        if (error) throw error
        setTrabalhos(data || [])
      } catch (error) {
        console.error('Erro ao carregar trabalhos:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTrabalhos()
  }, [])

  const handleDownload = async (trabalho: any) => {
    // Se não tem arquivo, não faz nada
    if (!trabalho.file_url) return

    // Se não tem senha, download direto
    if (!trabalho.password) {
      window.open(trabalho.file_url, '_blank')
      return
    }

    // Se tem senha, abrir modal
    setPasswordModal({show: true, trabalhoId: trabalho.id})
    setPassword('')
    setPasswordError('')
  }

  const submitPassword = async () => {
    if (!passwordModal.trabalhoId) return

    setDownloading(true)
    setPasswordError('')

    try {
      const response = await fetch('/api/download', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          trabalhoId: passwordModal.trabalhoId,
          password: password
        })
      })

      const result = await response.json()

      if (result.success) {
        // Download autorizado
        window.open(result.downloadUrl, '_blank')
        setPasswordModal({show: false, trabalhoId: null})
        setPassword('')
      } else {
        setPasswordError(result.error || 'Erro no download')
      }
    } catch (error) {
      setPasswordError('Erro de conexão')
    } finally {
      setDownloading(false)
    }
  }

  if (loading) {
    return (
      <section style={{ padding: '40px 20px', textAlign: 'center' }}>
        <div>Carregando trabalhos...</div>
      </section>
    )
  }

  return (
    <>
      <section className="card">
        <h2>📚 Trabalhos Acadêmicos</h2>
        {trabalhos && trabalhos.length > 0 ? (
          <div style={{ display: 'grid', gap: '24px' }}>
            {trabalhos.map((t: any) => (
              <div key={t.id} className="card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                  <div style={{ 
                    minWidth: '60px', 
                    height: '60px', 
                    backgroundColor: 'var(--primary)', 
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    color: 'white',
                    fontWeight: 'bold'
                  }}>
                    {t.ordem}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: '0 0 8px 0', color: 'var(--primary)' }}>
                      {t.titulo}
                    </h3>
                    
                    {t.resumo && (
                      <p style={{ 
                        margin: '0 0 12px 0', 
                        color: 'var(--text-muted)',
                        lineHeight: '1.5'
                      }}>
                        {t.resumo}
                      </p>
                    )}
                    
                    <div style={{ 
                      display: 'flex', 
                      flexWrap: 'wrap', 
                      gap: '8px',
                      marginBottom: '12px'
                    }}>
                      {t.autores && (
                        <span className="badge secondary">
                          👤 {t.autores}
                        </span>
                      )}
                      {t.orientador && (
                        <span className="badge secondary">
                          🎓 {t.orientador}
                        </span>
                      )}
                      {t.instituicao && (
                        <span className="badge secondary">
                          🏛️ {t.instituicao}
                        </span>
                      )}
                      {t.revista_evento && (
                        <span className="badge secondary">
                          📖 {t.revista_evento}
                        </span>
                      )}
                    </div>
                    
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {t.link && (
                        <a 
                          href={t.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="badge"
                          style={{ 
                            textDecoration: 'none',
                            backgroundColor: 'var(--primary)',
                            color: 'white'
                          }}
                        >
                          🔗 Link Externo
                        </a>
                      )}
                      {t.file_url && t.file_name && (
                        <button 
                          onClick={() => handleDownload(t)}
                          className="badge"
                          style={{ 
                            textDecoration: 'none',
                            backgroundColor: 'var(--success)',
                            color: 'white',
                            border: 'none',
                            cursor: 'pointer'
                          }}
                        >
                          📄 {t.file_name} {t.password && '🔒'}
                        </button>
                      )}
                    </div>
                    
                    {t.tags && (
                      <div style={{ marginTop: '12px' }}>
                        {t.tags.split(',').map((tag, index) => (
                          <span 
                            key={index}
                            className="badge secondary"
                            style={{ marginRight: '4px', marginBottom: '4px' }}
                          >
                            #{tag.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📚</div>
            <p>Nenhum trabalho acadêmico disponível ainda.</p>
          </div>
        )}
      </section>

      {/* Password Modal */}
      {passwordModal.show && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="card" style={{
            maxWidth: '400px',
            width: '90%',
            padding: '24px'
          }}>
            <h3 style={{ marginBottom: '16px' }}>🔒 Arquivo Protegido</h3>
            <p style={{ marginBottom: '16px', color: 'var(--text-muted)' }}>
              Este arquivo requer senha para download.
            </p>
            
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Digite a senha"
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                marginBottom: '12px',
                fontSize: '1rem'
              }}
              onKeyPress={(e) => e.key === 'Enter' && submitPassword()}
            />
            
            {passwordError && (
              <div style={{
                color: 'var(--error)',
                marginBottom: '12px',
                fontSize: '0.9rem'
              }}>
                {passwordError}
              </div>
            )}
            
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  setPasswordModal({show: false, trabalhoId: null})
                  setPassword('')
                  setPasswordError('')
                }}
                style={{
                  padding: '8px 16px',
                  border: '1px solid var(--border)',
                  borderRadius: '4px',
                  backgroundColor: 'transparent',
                  cursor: 'pointer'
                }}
              >
                Cancelar
              </button>
              <button
                onClick={submitPassword}
                disabled={downloading || !password}
                style={{
                  padding: '8px 16px',
                  border: 'none',
                  borderRadius: '4px',
                  backgroundColor: 'var(--primary)',
                  color: 'white',
                  cursor: downloading || !password ? 'not-allowed' : 'pointer',
                  opacity: downloading || !password ? 0.6 : 1
                }}
              >
                {downloading ? 'Verificando...' : 'Download'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}