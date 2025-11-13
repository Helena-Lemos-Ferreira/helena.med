// src/app/admin/areas-interesse/page.tsx
'use client'
import { createClientBrowser } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'
import Link from 'next/link'

type AreaInteresse = { 
  id: number
  titulo: string
  descricao: string | null
  slug: string
  ordem: number
  ativo: boolean
  created_at?: string
  updated_at?: string
}

export default function AreasInteresseAdmin() {
  const supabase = createClientBrowser()
  const [areas, setAreas] = useState<AreaInteresse[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [editando, setEditando] = useState<number | null>(null)
  const [novo, setNovo] = useState<Partial<AreaInteresse>>({
    titulo: '',
    descricao: '',
    slug: '',
    ordem: 0,
    ativo: true
  })

  // Carregar áreas de interesse
  const carregarAreas = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('areas_interesse')
        .select('*')
        .order('ordem')
      
      if (error) throw error
      setAreas(data || [])
    } catch (error) {
      console.error('Erro ao carregar áreas:', error)
      alert('Erro ao carregar áreas de interesse')
    } finally {
      setLoading(false)
    }
  }

  // Gerar slug automaticamente
  const gerarSlug = (titulo: string) => {
    return titulo
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove acentos
      .replace(/[^a-z0-9\s-]/g, '') // Remove caracteres especiais
      .replace(/\s+/g, '-') // Substitui espaços por hífens
      .replace(/-+/g, '-') // Remove hífens duplicados
      .trim()
  }

  // Adicionar nova área
  const adicionarArea = async () => {
    if (!novo.titulo?.trim()) {
      alert('Título é obrigatório')
      return
    }

    setSaving(true)
    try {
      const slug = novo.slug || gerarSlug(novo.titulo)
      const ordem = novo.ordem || (areas.length + 1)

      const { data, error } = await supabase
        .from('areas_interesse')
        .insert([{
          titulo: novo.titulo.trim(),
          descricao: novo.descricao?.trim() || null,
          slug,
          ordem,
          ativo: novo.ativo ?? true
        }])
        .select()

      if (error) throw error

      setNovo({
        titulo: '',
        descricao: '',
        slug: '',
        ordem: 0,
        ativo: true
      })
      
      await carregarAreas()
      alert('Área de interesse adicionada com sucesso!')
    } catch (error: any) {
      console.error('Erro ao adicionar área:', error)
      if (error.code === '23505') {
        alert('Este slug já existe. Tente um título diferente.')
      } else {
        alert('Erro ao adicionar área de interesse')
      }
    } finally {
      setSaving(false)
    }
  }

  // Atualizar área
  const atualizarArea = async (area: AreaInteresse) => {
    setSaving(true)
    try {
      const { error } = await supabase
        .from('areas_interesse')
        .update({
          titulo: area.titulo,
          descricao: area.descricao,
          slug: area.slug,
          ordem: area.ordem,
          ativo: area.ativo,
          updated_at: new Date().toISOString()
        })
        .eq('id', area.id)

      if (error) throw error

      setEditando(null)
      await carregarAreas()
      alert('Área atualizada com sucesso!')
    } catch (error: any) {
      console.error('Erro ao atualizar área:', error)
      if (error.code === '23505') {
        alert('Este slug já existe. Tente um título diferente.')
      } else {
        alert('Erro ao atualizar área de interesse')
      }
    } finally {
      setSaving(false)
    }
  }

  // Excluir área
  const excluirArea = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir esta área de interesse?')) return

    setSaving(true)
    try {
      const { error } = await supabase
        .from('areas_interesse')
        .delete()
        .eq('id', id)

      if (error) throw error

      await carregarAreas()
      alert('Área excluída com sucesso!')
    } catch (error) {
      console.error('Erro ao excluir área:', error)
      alert('Erro ao excluir área de interesse')
    } finally {
      setSaving(false)
    }
  }

  // Reordenar áreas
  const reordenarArea = async (id: number, novaOrdem: number) => {
    setSaving(true)
    try {
      const { error } = await supabase
        .from('areas_interesse')
        .update({ ordem: novaOrdem })
        .eq('id', id)

      if (error) throw error
      await carregarAreas()
    } catch (error) {
      console.error('Erro ao reordenar:', error)
    } finally {
      setSaving(false)
    }
  }

  useEffect(() => {
    carregarAreas()
  }, [])

  // Auto-gerar slug quando título muda
  useEffect(() => {
    if (novo.titulo && !novo.slug) {
      setNovo(prev => ({ ...prev, slug: gerarSlug(novo.titulo || '') }))
    }
  }, [novo.titulo])

  return (
    <div className="admin-container">
      <div className="admin-header">
        <div>
          <h1>🔬 Áreas de Interesse</h1>
          <p>Gerencie as áreas de interesse exibidas na página inicial</p>
        </div>
        <Link href="/admin" className="btn secondary">
          ← Voltar ao Admin
        </Link>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Carregando áreas de interesse...</p>
        </div>
      )}

      {/* Formulário para Nova Área */}
      <div className="card">
        <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          ➕ Adicionar Nova Área de Interesse
        </h3>
        
        <div className="grid cols-2" style={{ gap: '16px', marginBottom: '16px' }}>
          <div className="section">
            <label>Título *</label>
            <input 
              value={novo.titulo} 
              onChange={e => setNovo({...novo, titulo: e.target.value})}
              placeholder="Ex: Cardiologia"
              disabled={saving}
            />
          </div>
          
          <div className="section">
            <label>Slug (URL)</label>
            <input 
              value={novo.slug} 
              onChange={e => setNovo({...novo, slug: e.target.value})}
              placeholder="cardiologia"
              disabled={saving}
            />
            <small style={{ color: 'var(--text-muted)' }}>
              Gerado automaticamente. URL: /areas-interesse/{novo.slug}
            </small>
          </div>
        </div>

        <div className="section" style={{ marginBottom: '16px' }}>
          <label>Descrição</label>
          <textarea 
            value={novo.descricao || ''} 
            onChange={e => setNovo({...novo, descricao: e.target.value})}
            placeholder="Descreva esta área de interesse..."
            rows={3}
            disabled={saving}
          />
        </div>

        <div className="grid cols-2" style={{ gap: '16px', marginBottom: '24px' }}>
          <div className="section">
            <label>Ordem</label>
            <input 
              type="number"
              value={novo.ordem} 
              onChange={e => setNovo({...novo, ordem: parseInt(e.target.value) || 0})}
              placeholder="0"
              disabled={saving}
            />
          </div>
          
          <div className="section">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input 
                type="checkbox"
                checked={novo.ativo}
                onChange={e => setNovo({...novo, ativo: e.target.checked})}
                disabled={saving}
              />
              Área ativa (visível no site)
            </label>
          </div>
        </div>

        <button 
          onClick={adicionarArea}
          disabled={saving || !novo.titulo?.trim()}
          style={{ minWidth: '150px' }}
        >
          {saving ? '💾 Salvando...' : '✅ Adicionar Área'}
        </button>
      </div>

      {/* Lista de Áreas */}
      <div className="card">
        <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          📋 Áreas de Interesse ({areas.length})
        </h3>
        
        {areas.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔬</div>
            <p>Nenhuma área de interesse cadastrada ainda.</p>
            <p>Adicione a primeira área acima!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {areas.map((area) => (
              <div key={area.id} className="item-card">
                {editando === area.id ? (
                  // Modo de edição
                  <div>
                    <div className="grid cols-2" style={{ gap: '16px', marginBottom: '16px' }}>
                      <div className="section">
                        <label>Título</label>
                        <input 
                          value={area.titulo}
                          onChange={e => setAreas(areas.map(a => 
                            a.id === area.id ? {...a, titulo: e.target.value} : a
                          ))}
                          disabled={saving}
                        />
                      </div>
                      <div className="section">
                        <label>Slug</label>
                        <input 
                          value={area.slug}
                          onChange={e => setAreas(areas.map(a => 
                            a.id === area.id ? {...a, slug: e.target.value} : a
                          ))}
                          disabled={saving}
                        />
                      </div>
                    </div>
                    
                    <div className="section" style={{ marginBottom: '16px' }}>
                      <label>Descrição</label>
                      <textarea 
                        value={area.descricao || ''}
                        onChange={e => setAreas(areas.map(a => 
                          a.id === area.id ? {...a, descricao: e.target.value} : a
                        ))}
                        rows={3}
                        disabled={saving}
                      />
                    </div>
                    
                    <div className="grid cols-3" style={{ gap: '16px', marginBottom: '16px' }}>
                      <div className="section">
                        <label>Ordem</label>
                        <input 
                          type="number"
                          value={area.ordem}
                          onChange={e => setAreas(areas.map(a => 
                            a.id === area.id ? {...a, ordem: parseInt(e.target.value) || 0} : a
                          ))}
                          disabled={saving}
                        />
                      </div>
                      <div className="section">
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <input 
                            type="checkbox"
                            checked={area.ativo}
                            onChange={e => setAreas(areas.map(a => 
                              a.id === area.id ? {...a, ativo: e.target.checked} : a
                            ))}
                            disabled={saving}
                          />
                          Ativo
                        </label>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        onClick={() => atualizarArea(area)}
                        disabled={saving}
                        className="btn primary"
                      >
                        {saving ? '💾 Salvando...' : '✅ Salvar'}
                      </button>
                      <button 
                        onClick={() => setEditando(null)}
                        disabled={saving}
                        className="btn secondary"
                      >
                        ❌ Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  // Modo de visualização
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div>
                        <h4 style={{ 
                          marginBottom: '4px',
                          color: area.ativo ? 'var(--unifacef-blue)' : 'var(--text-muted)'
                        }}>
                          {area.titulo}
                          {!area.ativo && <span style={{ marginLeft: '8px', fontSize: '0.8rem' }}>(Inativo)</span>}
                        </h4>
                        <p style={{ 
                          fontSize: '0.9rem', 
                          color: 'var(--text-secondary)',
                          marginBottom: '8px'
                        }}>
                          URL: /areas-interesse/{area.slug}
                        </p>
                        {area.descricao && (
                          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            {area.descricao}
                          </p>
                        )}
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className="badge secondary">#{area.ordem}</span>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button 
                            onClick={() => reordenarArea(area.id, area.ordem - 1)}
                            disabled={saving || area.ordem <= 1}
                            className="btn-icon"
                            title="Mover para cima"
                          >
                            ⬆️
                          </button>
                          <button 
                            onClick={() => reordenarArea(area.id, area.ordem + 1)}
                            disabled={saving}
                            className="btn-icon"
                            title="Mover para baixo"
                          >
                            ⬇️
                          </button>
                          <button 
                            onClick={() => setEditando(area.id)}
                            disabled={saving}
                            className="btn-icon"
                            title="Editar"
                          >
                            ✏️
                          </button>
                          <button 
                            onClick={() => excluirArea(area.id)}
                            disabled={saving}
                            className="btn-icon danger"
                            title="Excluir"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Informações */}
      <div className="card info">
        <h4>ℹ️ Informações Importantes</h4>
        <ul>
          <li><strong>Slug:</strong> É usado para criar a URL da página (/areas-interesse/slug)</li>
          <li><strong>Ordem:</strong> Define a sequência de exibição na página inicial</li>
          <li><strong>Ativo:</strong> Apenas áreas ativas são exibidas no site</li>
          <li><strong>Páginas:</strong> Cada área terá sua própria página com conteúdo detalhado</li>
        </ul>
      </div>
    </div>
  )
}