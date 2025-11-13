// src/app/admin/trabalhos/page.tsx
'use client'
import { createClientBrowser } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'
import Link from 'next/link'

type TrabalhoItem = { 
  id: number
  tipo: 'Resumo' | 'Poster' | 'Extensão' | 'Artigo' | 'TCC' | 'Monografia' | 'Pesquisa' | 'Outro'
  titulo: string
  resumo: string | null
  link: string | null
  ordem: number
  autores?: string
  orientador?: string
  instituicao?: string
  data_publicacao?: string
  revista_evento?: string
  status?: 'publicado' | 'em_andamento' | 'submetido' | 'aprovado'
  tags?: string
  password?: string | null
}

export default function TrabalhosAdmin() {
  const supabase = createClientBrowser()
  const [items, setItems] = useState<TrabalhoItem[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [editando, setEditando] = useState<number | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [novo, setNovo] = useState<Omit<TrabalhoItem, 'id' | 'ordem'>>({
    tipo: 'Resumo',
    titulo: '',
    resumo: '',
    link: '',
    autores: '',
    orientador: '',
    instituicao: '',
    data_publicacao: '',
    revista_evento: '',
    status: 'em_andamento',
    tags: '',
    password: ''
  })

  async function carregar() {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('trabalhos')
        .select('*')
        .order('ordem', { ascending: true })
      
      if (error) throw error
      setItems(data || [])
    } catch (error) {
      console.error('Erro ao carregar trabalhos:', error)
    }
    setLoading(false)
  }

  useEffect(() => { carregar() }, [])

  async function adicionar() {
    if (!novo.titulo.trim()) {
      alert('❌ Título é obrigatório!')
      return
    }

    setSaving(true)
    setUploading(true)
    
    try {
      let fileUrl = null
      let fileName = null

      // Upload do arquivo se existir
      if (file) {
        const fileExt = file.name.split('.').pop()
        const uniqueFileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
        const filePath = `trabalhos/${uniqueFileName}`

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('helena')
          .upload(filePath, file)

        if (uploadError) {
          throw new Error(`Erro no upload: ${uploadError.message}`)
        }

        const { data: { publicUrl } } = supabase.storage
          .from('helena')
          .getPublicUrl(uploadData.path)

        fileUrl = publicUrl
        fileName = file.name
      }

      const { error } = await supabase.from('trabalhos').insert({
        ...novo,
        file_url: fileUrl,
        file_name: fileName,
        ordem: items.length
      })
      
      if (error) throw error
      
      setNovo({
        tipo: 'Resumo',
        titulo: '',
        resumo: '',
        link: '',
        autores: '',
        orientador: '',
        instituicao: '',
        data_publicacao: '',
        revista_evento: '',
        status: 'em_andamento',
        tags: ''
      })
      setFile(null)
      
      await carregar()
      alert('✅ Trabalho adicionado com sucesso!')
    } catch (error: any) {
      alert(`❌ Erro: ${error.message}`)
    }
    setSaving(false)
    setUploading(false)
  }

  async function remover(id: number) {
    if (!confirm('❓ Tem certeza que deseja remover este trabalho?')) return
    
    try {
      const { error } = await supabase.from('trabalhos').delete().eq('id', id)
      if (error) throw error
      await carregar()
      alert('✅ Trabalho removido com sucesso!')
    } catch (error: any) {
      alert(`❌ Erro: ${error.message}`)
    }
  }

  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case 'Resumo': return '📄'
      case 'Poster': return '🖼️'
      case 'Extensão': return '🤝'
      case 'Artigo': return '📰'
      case 'TCC': return '🎓'
      case 'Monografia': return '📚'
      case 'Pesquisa': return '🔬'
      default: return '📋'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'publicado': return '✅'
      case 'aprovado': return '👍'
      case 'submetido': return '📤'
      case 'em_andamento': return '⏳'
      default: return '❓'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'publicado': return 'var(--success)'
      case 'aprovado': return 'var(--primary)'
      case 'submetido': return 'var(--warning)'
      case 'em_andamento': return 'var(--info)'
      default: return 'var(--text-muted)'
    }
  }

  if (loading) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
        <div style={{ fontSize: '2rem', marginBottom: '16px' }}>⏳</div>
        <p>Carregando trabalhos acadêmicos...</p>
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
              📚 Gerenciar Trabalhos Acadêmicos
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Organize seus trabalhos, pesquisas e publicações científicas
            </p>
          </div>
          <Link href="/admin" className="badge secondary">
            ← Voltar ao Painel
          </Link>
        </div>
      </div>

      {/* Formulário para Novo Trabalho */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          ➕ Adicionar Novo Trabalho
        </h3>
        
        <div className="grid cols-3" style={{ gap: '16px', marginBottom: '16px' }}>
          <div className="section">
            <label>Tipo de Trabalho</label>
            <select 
              value={novo.tipo} 
              onChange={e => setNovo({...novo, tipo: e.target.value as any})}
            >
              <option value="Resumo">📄 Resumo</option>
              <option value="Poster">🖼️ Poster</option>
              <option value="Artigo">📰 Artigo</option>
              <option value="TCC">🎓 TCC</option>
              <option value="Monografia">📚 Monografia</option>
              <option value="Pesquisa">🔬 Pesquisa</option>
              <option value="Extensão">🤝 Extensão</option>
              <option value="Outro">📋 Outro</option>
            </select>
          </div>
          
          <div className="section">
            <label>Status</label>
            <select 
              value={novo.status} 
              onChange={e => setNovo({...novo, status: e.target.value as any})}
            >
              <option value="em_andamento">⏳ Em Andamento</option>
              <option value="submetido">📤 Submetido</option>
              <option value="aprovado">👍 Aprovado</option>
              <option value="publicado">✅ Publicado</option>
            </select>
          </div>

          <div className="section">
            <label>Data de Publicação</label>
            <input 
              type="date"
              value={novo.data_publicacao} 
              onChange={e => setNovo({...novo, data_publicacao: e.target.value})}
            />
          </div>
        </div>

        <div className="section" style={{ marginBottom: '16px' }}>
          <label>Título do Trabalho</label>
          <input 
            value={novo.titulo} 
            onChange={e => setNovo({...novo, titulo: e.target.value})}
            placeholder="Ex: Estudo sobre a eficácia de novos tratamentos..."
          />
        </div>

        <div className="section" style={{ marginBottom: '16px' }}>
          <label>Resumo/Descrição</label>
          <textarea 
            value={novo.resumo || ''} 
            onChange={e => setNovo({...novo, resumo: e.target.value})}
            placeholder="Descreva o objetivo, metodologia e principais resultados..."
            rows={4}
          />
        </div>

        <div className="grid cols-2" style={{ gap: '16px', marginBottom: '16px' }}>
          <div className="section">
            <label>Autores</label>
            <input 
              value={novo.autores} 
              onChange={e => setNovo({...novo, autores: e.target.value})}
              placeholder="Helena Lemos, João Silva, Maria Santos"
            />
          </div>
          
          <div className="section">
            <label>Orientador</label>
            <input 
              value={novo.orientador} 
              onChange={e => setNovo({...novo, orientador: e.target.value})}
              placeholder="Prof. Dr. Nome do Orientador"
            />
          </div>
        </div>

        <div className="grid cols-2" style={{ gap: '16px', marginBottom: '16px' }}>
          <div className="section">
            <label>Instituição</label>
            <input 
              value={novo.instituicao} 
              onChange={e => setNovo({...novo, instituicao: e.target.value})}
              placeholder="Universidade ou instituição"
            />
          </div>
          
          <div className="section">
            <label>Revista/Evento</label>
            <input 
              value={novo.revista_evento} 
              onChange={e => setNovo({...novo, revista_evento: e.target.value})}
              placeholder="Nome da revista ou evento"
            />
          </div>
        </div>

        <div className="grid cols-2" style={{ gap: '16px', marginBottom: '24px' }}>
          <div className="section">
            <label>Link (PDF/Site)</label>
            <input 
              type="url"
              value={novo.link || ''} 
              onChange={e => setNovo({...novo, link: e.target.value})}
              placeholder="https://drive.google.com/... ou DOI"
            />
          </div>
          
          <div className="section">
            <label>Tags (separadas por vírgula)</label>
            <input 
              value={novo.tags} 
              onChange={e => setNovo({...novo, tags: e.target.value})}
              placeholder="medicina, cardiologia, pesquisa"
            />
          </div>
        </div>

        {/* Seção de Senha para Proteção do Arquivo */}
        <div className="section" style={{ marginBottom: '24px' }}>
          <label>🔒 Senha para Acesso ao Arquivo (opcional)</label>
          <input 
            type="password"
            value={novo.password || ''} 
            onChange={e => setNovo({...novo, password: e.target.value})}
            placeholder="Deixe em branco para acesso livre"
          />
          <small style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px', display: 'block' }}>
            Se definida, os usuários precisarão inserir esta senha para baixar o arquivo
          </small>
        </div>

        {/* Seção de Upload de Arquivo */}
        <div className="section" style={{ marginBottom: '24px' }}>
          <label>📎 Arquivo do Trabalho (PDF, DOC, etc.)</label>
          <div style={{ 
            border: '2px dashed var(--border)', 
            borderRadius: '8px', 
            padding: '20px', 
            textAlign: 'center',
            backgroundColor: file ? 'var(--bg-secondary)' : 'transparent'
          }}>
            {!file ? (
              <>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📄</div>
                <p style={{ marginBottom: '12px', color: 'var(--text-secondary)' }}>
                  Clique para selecionar um arquivo ou arraste aqui
                </p>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.txt,.rtf"
                  onChange={(e) => {
                    const selectedFile = e.target.files?.[0]
                    if (selectedFile) {
                      setFile(selectedFile)
                    }
                  }}
                  style={{ display: 'none' }}
                  id="file-upload"
                />
                <label 
                  htmlFor="file-upload" 
                  className="badge"
                  style={{ cursor: 'pointer', padding: '8px 16px' }}
                >
                  📁 Selecionar Arquivo
                </label>
              </>
            ) : (
              <div>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>✅</div>
                <p style={{ marginBottom: '8px', fontWeight: 'bold' }}>{file.name}</p>
                <p style={{ marginBottom: '12px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="badge secondary"
                  style={{ cursor: 'pointer' }}
                >
                  🗑️ Remover
                </button>
              </div>
            )}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Formatos aceitos: PDF, DOC, DOCX, TXT, RTF (máx. 10MB)
          </p>
        </div>

        <button 
          onClick={adicionar}
          disabled={saving || uploading}
          style={{ minWidth: '150px' }}
        >
          {uploading ? '📤 Enviando arquivo...' : saving ? '💾 Salvando...' : '✅ Adicionar Trabalho'}
        </button>
      </div>

      {/* Lista de Trabalhos */}
      <div className="card">
        <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          📋 Trabalhos Acadêmicos ({items.length})
        </h3>
        
        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📚</div>
            <p>Nenhum trabalho acadêmico cadastrado ainda.</p>
            <p>Adicione seu primeiro trabalho acima!</p>
          </div>
        ) : (
          <div className="grid cols-1" style={{ gap: '16px' }}>
            {items.map((item) => (
              <div 
                key={item.id} 
                className="card"
                style={{ 
                  borderLeft: `4px solid ${getStatusColor(item.status || 'em_andamento')}`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{ fontSize: '2rem' }}>
                    {getTipoIcon(item.tipo)}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                      <span className="badge">{item.tipo}</span>
                      <span 
                        className="badge" 
                        style={{ backgroundColor: getStatusColor(item.status || 'em_andamento') }}
                      >
                        {getStatusIcon(item.status || 'em_andamento')} {item.status?.replace('_', ' ') || 'Em Andamento'}
                      </span>
                      {item.data_publicacao && (
                        <span className="badge secondary">
                          📅 {new Date(item.data_publicacao).toLocaleDateString('pt-BR')}
                        </span>
                      )}
                    </div>
                    
                    <h4 style={{ margin: '0 0 8px 0' }}>{item.titulo}</h4>
                    
                    {item.resumo && (
                      <p style={{ color: 'var(--text-secondary)', marginBottom: '12px', fontSize: '0.9rem' }}>
                        {item.resumo}
                      </p>
                    )}
                    
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {item.autores && (
                        <span>👥 {item.autores}</span>
                      )}
                      {item.orientador && (
                        <span>👨‍🏫 {item.orientador}</span>
                      )}
                      {item.instituicao && (
                        <span>🏢 {item.instituicao}</span>
                      )}
                      {item.revista_evento && (
                        <span>📰 {item.revista_evento}</span>
                      )}
                    </div>
                    
                    {item.tags && (
                      <div style={{ marginTop: '8px' }}>
                        {item.tags.split(',').map((tag, idx) => (
                          <span 
                            key={idx}
                            className="badge secondary"
                            style={{ 
                              fontSize: '0.7rem', 
                              marginRight: '4px',
                              marginBottom: '4px'
                            }}
                          >
                            #{tag.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {item.link && (
                      <a 
                        href={item.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="badge"
                        style={{ 
                          backgroundColor: 'var(--primary)',
                          textDecoration: 'none',
                          textAlign: 'center'
                        }}
                      >
                        🔗 Abrir
                      </a>
                    )}
                    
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