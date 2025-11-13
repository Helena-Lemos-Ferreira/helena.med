// src/app/admin/perfil/page.tsx
'use client'
import { createClientBrowser } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function PerfilAdmin() {
  const supabase = createClientBrowser()
  const [form, setForm] = useState({
    nome: 'Helena Lemos',
    headline: 'Estudante de Medicina',
    bio: '',
    semestre: '2º semestre',
    cv_url: '',
    email_contato: 'contato@helena.med.br',
    instagram: '',
    linkedin: '',
    telefone: '',
    cidade: '',
    universidade: 'Uni-FACEF'
  })
  const [id, setId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    (async () => {
      try {
        const { data } = await supabase.from('perfis').select('*').limit(1).single()
        if (data) { 
          setForm({ ...form, ...data }); 
          setId(data.id) 
        }
      } catch (error) {
        console.log('Nenhum perfil encontrado, criando novo...')
      }
      setLoading(false)
    })()
    // eslint-disable-next-line
  }, [])

  async function salvar() {
    setSaving(true)
    try {
      if (id) {
        const { error } = await supabase.from('perfis').update(form).eq('id', id)
        if (error) throw error
        alert('✅ Perfil atualizado com sucesso!')
      } else {
        const { data, error } = await supabase.from('perfis').insert(form).select().single()
        if (error) throw error
        setId(data.id)
        alert('✅ Perfil criado com sucesso!')
      }
    } catch (error: any) {
      alert(`❌ Erro: ${error.message}`)
    }
    setSaving(false)
  }

  if (loading) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
        <div style={{ fontSize: '2rem', marginBottom: '16px' }}>⏳</div>
        <p>Carregando informações do perfil...</p>
      </div>
    )
  }

  return (
    <div style={{ paddingTop: '40px' }}>
      {/* Header */}
      <div className="card card-medical" style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              👤 Gerenciar Perfil
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Atualize suas informações pessoais e profissionais
            </p>
          </div>
          <Link href="/admin" className="badge secondary">
            ← Voltar ao Painel
          </Link>
        </div>
      </div>

      {/* Formulário */}
      <div className="grid cols-2" style={{ gap: '32px' }}>
        {/* Informações Pessoais */}
        <div className="card">
          <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            🏷️ Informações Pessoais
          </h3>
          
          <div className="section">
            <label>Nome Completo</label>
            <input 
              value={form.nome} 
              onChange={e => setForm({...form, nome: e.target.value})}
              placeholder="Seu nome completo"
            />
          </div>

          <div className="section">
            <label>Título/Headline</label>
            <input 
              value={form.headline} 
              onChange={e => setForm({...form, headline: e.target.value})}
              placeholder="Ex: Estudante de Medicina"
            />
          </div>

          <div className="section">
            <label>Biografia</label>
            <textarea 
              value={form.bio} 
              onChange={e => setForm({...form, bio: e.target.value})}
              placeholder="Conte um pouco sobre você, sua jornada na medicina..."
              rows={4}
            />
          </div>

          <div className="section">
            <label>Cidade</label>
            <input 
              value={form.cidade} 
              onChange={e => setForm({...form, cidade: e.target.value})}
              placeholder="Sua cidade"
            />
          </div>
        </div>

        {/* Informações Acadêmicas */}
        <div className="card">
          <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            🎓 Informações Acadêmicas
          </h3>
          
          <div className="section">
            <label>Universidade</label>
            <input 
              value={form.universidade} 
              onChange={e => setForm({...form, universidade: e.target.value})}
              placeholder="Nome da universidade"
            />
          </div>

          <div className="section">
            <label>Semestre/Período</label>
            <input 
              value={form.semestre} 
              onChange={e => setForm({...form, semestre: e.target.value})}
              placeholder="Ex: 2º semestre, 3º ano"
            />
          </div>

          <div className="section">
            <label>Link do Currículo (CV)</label>
            <input 
              value={form.cv_url} 
              onChange={e => setForm({...form, cv_url: e.target.value})}
              placeholder="https://drive.google.com/..."
              type="url"
            />
            <small style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              💡 Recomendamos usar Google Drive ou Dropbox
            </small>
          </div>
        </div>
      </div>

      {/* Contato e Redes Sociais */}
      <div className="card" style={{ marginTop: '32px' }}>
        <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          📱 Contato e Redes Sociais
        </h3>
        
        <div className="grid cols-3">
          <div className="section">
            <label>E-mail de Contato</label>
            <input 
              value={form.email_contato} 
              onChange={e => setForm({...form, email_contato: e.target.value})}
              placeholder="seu@email.com"
              type="email"
            />
          </div>

          <div className="section">
            <label>Telefone</label>
            <input 
              value={form.telefone} 
              onChange={e => setForm({...form, telefone: e.target.value})}
              placeholder="(11) 99999-9999"
            />
          </div>

          <div className="section">
            <label>Instagram</label>
            <input 
              value={form.instagram} 
              onChange={e => setForm({...form, instagram: e.target.value})}
              placeholder="https://instagram.com/seu_usuario"
              type="url"
            />
          </div>
        </div>

        <div className="section">
          <label>LinkedIn</label>
          <input 
            value={form.linkedin} 
            onChange={e => setForm({...form, linkedin: e.target.value})}
            placeholder="https://linkedin.com/in/seu-perfil"
            type="url"
          />
        </div>
      </div>

      {/* Botões de Ação */}
      <div className="card" style={{ marginTop: '32px', textAlign: 'center' }}>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button 
            onClick={salvar}
            disabled={saving}
            className={saving ? 'secondary' : ''}
            style={{ minWidth: '150px' }}
          >
            {saving ? '💾 Salvando...' : '✅ Salvar Perfil'}
          </button>
          
          <Link href="/admin" className="badge secondary" style={{ padding: '12px 24px', textDecoration: 'none' }}>
            ❌ Cancelar
          </Link>
        </div>
      </div>
    </div>
  )
}