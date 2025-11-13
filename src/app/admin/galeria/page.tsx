// src/app/admin/galeria/page.tsx
'use client'
import { createClientBrowser } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'

type ImagemItem = { 
  id: number
  url: string
  alt: string | null
  ordem: number
  categoria?: string
  descricao?: string
  data_upload?: string
  tamanho?: number
  tipo?: string
}

export default function GaleriaAdmin() {
  const supabase = createClientBrowser()
  const [itens, setItens] = useState<ImagemItem[]>([])
  const [file, setFile] = useState<File | null>(null)
  const [alt, setAlt] = useState('')
  const [categoria, setCategoria] = useState('')
  const [descricao, setDescricao] = useState('')
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const categorias = [
    'Carrossel',
    'Anatomia',
    'Fisiologia', 
    'Patologia',
    'Cirurgia',
    'Clínica Médica',
    'Eventos Acadêmicos',
    'Pesquisa',
    'Estágios',
    'Outros'
  ]

  async function carregar() {
    setLoading(true)
    try {
      const { data } = await supabase
        .from('imagens')
        .select('*')
        .order('ordem', { ascending: true })
      setItens(data || [])
    } catch (error) {
      console.error('Erro ao carregar imagens:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { carregar() }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null
    setFile(selectedFile)
    
    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile)
      setPreviewUrl(url)
    } else {
      setPreviewUrl(null)
    }
  }

  async function upload() {
    if (!file) {
      alert('Selecione um arquivo de imagem')
      return
    }

    if (!alt.trim()) {
      alert('Adicione um texto alternativo para a imagem')
      return
    }

    console.log('Estado uploading antes:', uploading)
    setUploading(true)
    
    // Força uma pequena pausa para garantir que o estado seja atualizado
    await new Promise(resolve => setTimeout(resolve, 100))
    
    console.log('Estado uploading definido para true')
    console.log('Iniciando upload...', { file: file.name, alt, categoria })
    
    try {
      // Verificar conexão com Supabase
      console.log('Testando conexão com Supabase...')
      const { data: testData, error: testError } = await supabase
        .from('imagens')
        .select('count')
        .limit(1)
      
      if (testError) {
        console.error('Erro de conexão com Supabase:', testError)
        throw new Error(`Erro de conexão: ${testError.message}`)
      }
      
      console.log('Conexão com Supabase OK')
      
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
      const path = `gallery/${fileName}`

      console.log('Fazendo upload para:', path)
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('helena')
        .upload(path, file)

      if (uploadError) {
        console.error('Erro no upload do storage:', uploadError)
        throw new Error(`Erro no storage: ${uploadError.message}`)
      }

      console.log('Upload realizado com sucesso:', uploadData)
      const { data: { publicUrl } } = supabase.storage
        .from('helena')
        .getPublicUrl(uploadData.path)

      console.log('URL pública gerada:', publicUrl)

      const dadosImagem = {
        url: publicUrl,
        alt: alt.trim(),
        categoria: categoria || 'Outros',
        descricao: descricao.trim() || null,
        ordem: itens.length,
        data_upload: new Date().toISOString(),
        tamanho: file.size,
        tipo: file.type
      }

      console.log('Inserindo no banco:', dadosImagem)
      const { data: insertData, error: insertError } = await supabase
        .from('imagens')
        .insert(dadosImagem)
        .select()
      
      if (insertError) {
        console.error('Erro ao inserir no banco:', insertError)
        console.error('Código do erro:', insertError.code)
        console.error('Detalhes:', insertError.details)
        console.error('Hint:', insertError.hint)
        throw new Error(`Erro no banco: ${insertError.message}`)
      }

      console.log('Imagem inserida com sucesso no banco:', insertData)

      // Limpar formulário
      setFile(null)
      setAlt('')
      setCategoria('')
      setDescricao('')
      setPreviewUrl(null)
      
      // Recarregar lista
      await carregar()
      
      alert('Imagem enviada com sucesso!')
    } catch (error) {
      console.error('Erro no upload:', error)
      console.error('Stack trace:', error.stack)
      
      let mensagemErro = 'Erro desconhecido'
      if (error.message) {
        mensagemErro = error.message
      } else if (typeof error === 'string') {
        mensagemErro = error
      }
      
      alert(`Erro ao enviar imagem: ${mensagemErro}. Verifique o console para mais detalhes.`)
    } finally {
      setUploading(false)
      console.log('Estado uploading definido para false')
    }
  }

  async function remover(id: number, url: string) {
    if (!confirm('Tem certeza que deseja remover esta imagem?')) return

    try {
      // Extrair o path da URL para deletar do storage
      const urlParts = url.split('/')
      const path = `gallery/${urlParts[urlParts.length - 1]}`
      
      // Deletar do storage
      await supabase.storage.from('helena').remove([path])
      
      // Deletar do banco
      await supabase.from('imagens').delete().eq('id', id)
      
      await carregar()
      alert('Imagem removida com sucesso!')
    } catch (error) {
      console.error('Erro ao remover imagem:', error)
      alert('Erro ao remover imagem. Tente novamente.')
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="admin-container">
      {/* Header */}
      <div className="admin-header">
        <div className="admin-header-content">
          <div className="admin-title">
            <h1>🖼️ Gerenciar Galeria</h1>
            <p>Organize e gerencie as imagens do portfólio médico</p>
          </div>
          <div className="admin-stats">
            <div className="stat-item">
              <span className="stat-number">{itens.length}</span>
              <span className="stat-label">Imagens</span>
            </div>
          </div>
        </div>
      </div>

      {/* Formulário de Upload */}
      <div className="admin-section">
        <h2 className="section-title">📤 Adicionar Nova Imagem</h2>
        <div className="upload-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="file-input" className="form-label">
                Selecionar Imagem *
              </label>
              <input
                id="file-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="form-input"
                disabled={uploading}
              />
              {file && (
                <div className="file-info">
                  <span className="file-name">{file.name}</span>
                  <span className="file-size">({formatFileSize(file.size)})</span>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="alt-input" className="form-label">
                Texto Alternativo *
              </label>
              <input
                id="alt-input"
                type="text"
                placeholder="Descreva a imagem para acessibilidade"
                value={alt}
                onChange={(e) => setAlt(e.target.value)}
                className="form-input"
                disabled={uploading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="categoria-select" className="form-label">
                Categoria
              </label>
              <select
                id="categoria-select"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                className="form-select"
                disabled={uploading}
              >
                <option value="">Selecione uma categoria</option>
                {categorias.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'Carrossel' ? '🎠 Carrossel (Página Inicial)' : cat}
                  </option>
                ))}
              </select>
              {categoria === 'Carrossel' && (
                <div style={{ 
                  marginTop: '8px', 
                  padding: '12px', 
                  background: 'var(--unifacef-light-blue)', 
                  borderRadius: '8px',
                  border: '1px solid var(--unifacef-blue)',
                  fontSize: '0.9rem'
                }}>
                  <strong>💡 Dica:</strong> Imagens marcadas como "Carrossel" aparecerão na página inicial do site.
                </div>
              )}
            </div>

            <div className="form-group full-width">
              <label htmlFor="descricao-input" className="form-label">
                Descrição Detalhada
              </label>
              <textarea
                id="descricao-input"
                placeholder="Adicione uma descrição detalhada da imagem"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                className="form-textarea"
                rows={3}
                disabled={uploading}
              />
            </div>
          </div>

          {previewUrl && (
            <div className="image-preview">
              <h3>Preview:</h3>
              <img src={previewUrl} alt="Preview" className="preview-image" />
            </div>
          )}

          <button
            onClick={() => {
              console.log('Botão clicado! Estado uploading:', uploading)
              upload()
            }}
            disabled={uploading || !file || !alt.trim()}
            className="btn-primary"
            style={{
              opacity: uploading ? 0.7 : 1,
              cursor: uploading ? 'not-allowed' : 'pointer'
            }}
          >
            {uploading ? '📤 Enviando...' : '📤 Enviar Imagem'}
          </button>
        </div>
      </div>

      {/* Lista de Imagens */}
      <div className="admin-section">
        <h2 className="section-title">🖼️ Imagens da Galeria</h2>
        
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Carregando imagens...</p>
          </div>
        ) : itens.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🖼️</div>
            <h3>Nenhuma imagem encontrada</h3>
            <p>Adicione a primeira imagem à galeria usando o formulário acima.</p>
          </div>
        ) : (
          <div className="gallery-grid">
            {itens.map((img) => (
              <div key={img.id} className="gallery-item">
                <div className="image-container">
                  <img 
                    src={img.url} 
                    alt={img.alt || 'Imagem da galeria'} 
                    className="gallery-image"
                  />
                  {img.categoria && (
                    <div className="image-category">{img.categoria}</div>
                  )}
                </div>
                
                <div className="image-info">
                  <h4 className="image-title">{img.alt}</h4>
                  {img.descricao && (
                    <p className="image-description">{img.descricao}</p>
                  )}
                  
                  <div className="image-meta">
                    {img.tamanho && (
                      <span className="meta-item">
                        📊 {formatFileSize(img.tamanho)}
                      </span>
                    )}
                    {img.data_upload && (
                      <span className="meta-item">
                        📅 {new Date(img.data_upload).toLocaleDateString('pt-BR')}
                      </span>
                    )}
                  </div>
                </div>

                <div className="image-actions">
                  <button
                    onClick={() => remover(img.id, img.url)}
                    className="btn-danger"
                    title="Remover imagem"
                  >
                    🗑️ Remover
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}