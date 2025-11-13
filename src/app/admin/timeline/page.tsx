// src/app/admin/timeline/page.tsx
'use client'
import { createClientBrowser } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'
import Sortable from 'sortablejs'
import Link from 'next/link'

type TimelineItem = { 
  id: number
  periodo: string
  titulo: string
  descricao: string | null
  ordem: number
  tipo?: 'academico' | 'profissional' | 'pessoal' | 'conquista'
  data_inicio?: string
  data_fim?: string
  instituicao?: string
  localizacao?: string
}

export default function TimelineAdmin() {
  const supabase = createClientBrowser()
  const [items, setItems] = useState<TimelineItem[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [editando, setEditando] = useState<number | null>(null)
  const [novo, setNovo] = useState({
    periodo: new Date().getFullYear().toString(),
    titulo: '',
    descricao: '',
    tipo: 'academico' as const,
    data_inicio: '',
    data_fim: '',
    instituicao: '',
    localizacao: ''
  })

  async function carregar() {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('timeline')
        .select('*')
        .order('ordem', { ascending: true })
      
      if (error) throw error
      setItems(data || [])
    } catch (error) {
      console.error('Erro ao carregar timeline:', error)
    }
    setLoading(false)
  }

  useEffect(() => { carregar() }, [])

  useEffect(() => {
    const el = document.getElementById('sortable-timeline')
    if (!el || items.length === 0) return
    
    Sortable.create(el, {
      animation: 150,
      handle: '.drag-handle',
      onEnd: async (evt) => {
        if (evt.oldIndex === evt.newIndex) return
        
        const nova = [...items]
        const [moved] = nova.splice(evt.oldIndex!, 1)
        nova.splice(evt.newIndex!, 0, moved)
        setItems(nova)
        
        // Atualizar ordem no banco
        try {
          await Promise.all(
            nova.map((it, idx) => 
              supabase.from('timeline').update({ ordem: idx }).eq('id', it.id)
            )
          )
        } catch (error) {
          console.error('Erro ao reordenar:', error)
          carregar() // Recarregar em caso de erro
        }
      }
    })
  }, [items.length])

  async function adicionar() {
    if (!novo.titulo.trim()) {
      alert('❌ Título é obrigatório!')
      return
    }

    setSaving(true)
    try {
      const { error } = await supabase.from('timeline').insert({
        ...novo,
        ordem: items.length
      })
      
      if (error) throw error
      
      setNovo({
        periodo: new Date().getFullYear().toString(),
        titulo: '',
        descricao: '',
        tipo: 'academico',
        data_inicio: '',
        data_fim: '',
        instituicao: '',
        localizacao: ''
      })
      
      await carregar()
      alert('✅ Item adicionado com sucesso!')
    } catch (error: any) {
      alert(`❌ Erro: ${error.message}`)
    }
    setSaving(false)
  }

  async function remover(id: number) {
    if (!confirm('❓ Tem certeza que deseja remover este item?')) return
    
    try {
      const { error } = await supabase.from('timeline').delete().eq('id', id)
      if (error) throw error
      await carregar()
      alert('✅ Item removido com sucesso!')
    } catch (error: any) {
      alert(`❌ Erro: ${error.message}`)
    }
  }

  async function salvarEdicao(item: TimelineItem) {
    try {
      const { error } = await supabase
        .from('timeline')
        .update(item)
        .eq('id', item.id)
      
      if (error) throw error
      setEditando(null)
      await carregar()
      alert('✅ Item atualizado com sucesso!')
    } catch (error: any) {
      alert(`❌ Erro: ${error.message}`)
    }
  }

  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case 'academico': return '🎓'
      case 'profissional': return '💼'
      case 'pessoal': return '👤'
      case 'conquista': return '🏆'
      default: return '📅'
    }
  }

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'academico': return 'var(--primary)'
      case 'profissional': return 'var(--success)'
      case 'pessoal': return 'var(--info)'
      case 'conquista': return 'var(--warning)'
      default: return 'var(--text-muted)'
    }
  }

  if (loading) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
        <div style={{ fontSize: '2rem', marginBottom: '16px' }}>⏳</div>
        <p>Carregando timeline...</p>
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
              📅 Gerenciar Timeline
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Organize sua jornada acadêmica e profissional cronologicamente
            </p>
          </div>
          <Link href="/admin" className="badge secondary">
            ← Voltar ao Painel
          </Link>
        </div>
      </div>

      {/* Formulário para Novo Item */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          ➕ Adicionar Novo Item
        </h3>
        
        <div className="grid cols-2" style={{ gap: '16px', marginBottom: '16px' }}>
          <div className="section">
            <label>Período/Ano</label>
            <input 
              value={novo.periodo} 
              onChange={e => setNovo({...novo, periodo: e.target.value})}
              placeholder="Ex: 2024, 2023-2024"
            />
          </div>
          
          <div className="section">
            <label>Tipo</label>
            <select 
              value={novo.tipo} 
              onChange={e => setNovo({...novo, tipo: e.target.value as any})}
            >
              <option value="academico">🎓 Acadêmico</option>
              <option value="profissional">💼 Profissional</option>
              <option value="pessoal">👤 Pessoal</option>
              <option value="conquista">🏆 Conquista</option>
            </select>
          </div>
        </div>

        <div className="section" style={{ marginBottom: '16px' }}>
          <label>Título</label>
          <input 
            value={novo.titulo} 
            onChange={e => setNovo({...novo, titulo: e.target.value})}
            placeholder="Ex: Ingresso na Faculdade de Medicina"
          />
        </div>

        <div className="section" style={{ marginBottom: '16px' }}>
          <label>Descrição</label>
          <textarea 
            value={novo.descricao} 
            onChange={e => setNovo({...novo, descricao: e.target.value})}
            placeholder="Descreva detalhes sobre este marco..."
            rows={3}
          />
        </div>

        <div className="grid cols-2" style={{ gap: '16px', marginBottom: '16px' }}>
          <div className="section">
            <label>Instituição</label>
            <input 
              value={novo.instituicao} 
              onChange={e => setNovo({...novo, instituicao: e.target.value})}
              placeholder="Nome da instituição"
            />
          </div>
          
          <div className="section">
            <label>Localização</label>
            <input 
              value={novo.localizacao} 
              onChange={e => setNovo({...novo, localizacao: e.target.value})}
              placeholder="Cidade, Estado"
            />
          </div>
        </div>

        <div className="grid cols-2" style={{ gap: '16px', marginBottom: '24px' }}>
          <div className="section">
            <label>Data de Início</label>
            <input 
              type="date"
              value={novo.data_inicio} 
              onChange={e => setNovo({...novo, data_inicio: e.target.value})}
            />
          </div>
          
          <div className="section">
            <label>Data de Fim (opcional)</label>
            <input 
              type="date"
              value={novo.data_fim} 
              onChange={e => setNovo({...novo, data_fim: e.target.value})}
            />
          </div>
        </div>

        <button 
          onClick={adicionar}
          disabled={saving}
          style={{ minWidth: '150px' }}
        >
          {saving ? '💾 Salvando...' : '✅ Adicionar Item'}
        </button>
      </div>

      {/* Lista de Items */}
      <div className="card">
        <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          📋 Items da Timeline ({items.length})
        </h3>
        
        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📅</div>
            <p>Nenhum item na timeline ainda.</p>
            <p>Adicione o primeiro item acima!</p>
          </div>
        ) : (
          <div id="sortable-timeline">
            {items.map((item) => (
              <div 
                key={item.id} 
                className="card"
                style={{ 
                  marginBottom: '16px',
                  borderLeft: `4px solid ${getTipoColor(item.tipo || 'academico')}`,
                  cursor: 'move'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div 
                    className="drag-handle"
                    style={{ 
                      fontSize: '1.2rem',
                      cursor: 'grab',
                      padding: '8px',
                      color: 'var(--text-muted)'
                    }}
                  >
                    ⋮⋮
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                      <span style={{ fontSize: '1.2rem' }}>
                        {getTipoIcon(item.tipo || 'academico')}
                      </span>
                      <span className="badge" style={{ backgroundColor: getTipoColor(item.tipo || 'academico') }}>
                        {item.periodo}
                      </span>
                      <h4 style={{ margin: 0, flex: 1 }}>{item.titulo}</h4>
                    </div>
                    
                    {item.descricao && (
                      <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>
                        {item.descricao}
                      </p>
                    )}
                    
                    {(item.instituicao || item.localizacao) && (
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        {item.instituicao && <span>🏢 {item.instituicao}</span>}
                        {item.instituicao && item.localizacao && <span> • </span>}
                        {item.localizacao && <span>📍 {item.localizacao}</span>}
                      </div>
                    )}
                  </div>
                  
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                      onClick={() => setEditando(editando === item.id ? null : item.id)}
                      className="badge secondary"
                      style={{ cursor: 'pointer' }}
                    >
                      {editando === item.id ? '❌' : '✏️'}
                    </button>
                    <button 
                      onClick={() => remover(item.id)}
                      className="badge"
                      style={{ backgroundColor: 'var(--danger)', cursor: 'pointer' }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}