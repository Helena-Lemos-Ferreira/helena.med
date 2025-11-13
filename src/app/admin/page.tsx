// src/app/admin/page.tsx
'use client'
import { createClientBrowser } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function AdminHome() {
  const supabase = createClientBrowser()
  const [session, setSession] = useState<any>(null)
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(true)
  const [loginLoading, setLoginLoading] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_e, sess) => {
      setSession(sess)
      setLoading(false)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  const handleLogin = async () => {
    if (!email) return
    setLoginLoading(true)
    try {
      const { error } = await supabase.auth.signInWithOtp({ 
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/admin`
        }
      })
      if (error) {
        alert(`Erro: ${error.message}`)
      } else {
        alert('✅ Link de acesso enviado para seu e-mail! Verifique sua caixa de entrada.')
      }
    } catch (error) {
      alert('Erro inesperado. Tente novamente.')
    }
    setLoginLoading(false)
  }

  if (loading) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
        <div style={{ fontSize: '2rem', marginBottom: '16px' }}>⏳</div>
        <p>Carregando painel administrativo...</p>
      </div>
    )
  }

  if (!session) {
    return (
      <div style={{ paddingTop: '40px' }}>
        <div className="card card-medical" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '24px' }}>🔐</div>
          <h2 style={{ marginBottom: '16px' }}>Painel Administrativo</h2>
          <p style={{ marginBottom: '32px', color: 'var(--text-secondary)' }}>
            Acesse o painel para gerenciar o conteúdo do seu site médico
          </p>
          
          <div className="section">
            <label>E-mail de acesso</label>
            <input 
              type="email"
              placeholder="seu@email.com" 
              value={email} 
              onChange={e => setEmail(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleLogin()}
            />
            <button 
              onClick={handleLogin}
              disabled={loginLoading || !email}
              className={loginLoading ? 'secondary' : ''}
            >
              {loginLoading ? '📧 Enviando...' : '🚀 Enviar Link de Acesso'}
            </button>
          </div>
          
          <div style={{ marginTop: '24px', padding: '16px', background: 'var(--panel)', borderRadius: '8px', fontSize: '0.9rem' }}>
            <p><strong>💡 Como funciona:</strong></p>
            <p>Digite seu e-mail e receba um link seguro para acessar o painel sem necessidade de senha.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ paddingTop: '40px' }}>
      {/* Header do Admin */}
      <div className="card card-medical" style={{ marginBottom: '32px', textAlign: 'center' }}>
        <h1 style={{ marginBottom: '8px' }}>🎛️ Painel Administrativo</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Bem-vindo(a), {session.user.email}
        </p>
        <button 
          onClick={() => supabase.auth.signOut()}
          className="secondary"
          style={{ marginTop: '16px' }}
        >
          🚪 Sair do Painel
        </button>
      </div>

      {/* Menu de Gerenciamento */}
      <div className="grid cols-2" style={{ marginBottom: '32px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            📝 Gerenciar Conteúdo
          </h3>
          <div className="section">
            <Link href="/admin/perfil" className="nav" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px' }}>
              👤 Perfil e Informações Pessoais
            </Link>
            <Link href="/admin/timeline" className="nav" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px' }}>
              📅 Timeline Acadêmica
            </Link>
            <Link href="/admin/rotina" className="nav" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px' }}>
              ⏰ Rotina de Estudos
            </Link>
            <Link href="/admin/trabalhos" className="nav" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px' }}>
              📚 Trabalhos Acadêmicos
            </Link>
            <Link href="/admin/galeria" className="nav" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px' }}>
              🖼️ Galeria de Fotos
            </Link>
            <Link href="/admin/areas-interesse" className="nav" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px' }}>
              🔬 Áreas de Interesse
            </Link>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            📊 Estatísticas Rápidas
          </h3>
          <div className="section">
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <span>📅 Eventos na Timeline</span>
              <span className="badge">-</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <span>📚 Trabalhos Publicados</span>
              <span className="badge">-</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <span>🖼️ Fotos na Galeria</span>
              <span className="badge">-</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0' }}>
              <span>⏰ Atividades na Rotina</span>
              <span className="badge">-</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ações Rápidas */}
      <div className="card" style={{ background: 'var(--panel)' }}>
        <h3 style={{ marginBottom: '20px', textAlign: 'center' }}>
          ⚡ Ações Rápidas
        </h3>
        <div className="grid cols-4">
          <Link href="/admin/perfil" className="card" style={{ textAlign: 'center', textDecoration: 'none' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>✏️</div>
            <h4>Editar Perfil</h4>
            <p style={{ fontSize: '0.9rem' }}>Atualizar informações</p>
          </Link>
          <Link href="/admin/timeline" className="card" style={{ textAlign: 'center', textDecoration: 'none' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>➕</div>
            <h4>Novo Evento</h4>
            <p style={{ fontSize: '0.9rem' }}>Adicionar à timeline</p>
          </Link>
          <Link href="/admin/trabalhos" className="card" style={{ textAlign: 'center', textDecoration: 'none' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📄</div>
            <h4>Novo Trabalho</h4>
            <p style={{ fontSize: '0.9rem' }}>Publicar projeto</p>
          </Link>
          <Link href="/admin/galeria" className="card" style={{ textAlign: 'center', textDecoration: 'none' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📸</div>
            <h4>Upload Foto</h4>
            <p style={{ fontSize: '0.9rem' }}>Adicionar imagem</p>
          </Link>
        </div>
      </div>
    </div>
  )
}