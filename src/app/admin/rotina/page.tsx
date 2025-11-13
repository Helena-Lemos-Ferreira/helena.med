// src/app/admin/rotina/page.tsx
'use client'
import { createClientBrowser } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'

type RotinaItem = { 
  id: number
  periodo: 'manha' | 'tarde' | 'noite'
  descricao: string
  ordem: number
  horario_inicio?: string
  horario_fim?: string
  categoria?: string
  prioridade?: 'baixa' | 'media' | 'alta'
  dias_semana?: string[]
  observacoes?: string
}

export default function RotinaAdmin() {
  const supabase = createClientBrowser()
  const [items, setItems] = useState<RotinaItem[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [novo, setNovo] = useState<Partial<RotinaItem>>({
    periodo: 'manha',
    descricao: '',
    horario_inicio: '',
    horario_fim: '',
    categoria: '',
    prioridade: 'media',
    dias_semana: [],
    observacoes: ''
  })

  const categorias = [
    'Estudos',
    'Aulas',
    'Estágio',
    'Pesquisa',
    'Exercícios',
    'Alimentação',
    'Descanso',
    'Atividades Pessoais',
    'Outros'
  ]

  const diasSemana = [
    'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'
  ]

  async function carregar() {
    setLoading(true)
    try {
      const { data } = await supabase
        .from('rotina')
        .select('*')
        .order('ordem', { ascending: true })
      setItems(data || [])
    } catch (error) {
      console.error('Erro ao carregar rotina:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { carregar() }, [])

  async function adicionar() {
    if (!novo.descricao?.trim()) {
      alert('Adicione uma descrição para a atividade')
      return
    }

    setSaving(true)
    try {
      await supabase.from('rotina').insert({
        ...novo,
        ordem: items.length,
        descricao: novo.descricao.trim()
      })

      // Limpar formulário
      setNovo({
        periodo: 'manha',
        descricao: '',
        horario_inicio: '',
        horario_fim: '',
        categoria: '',
        prioridade: 'media',
        dias_semana: [],
        observacoes: ''
      })

      await carregar()
      alert('Atividade adicionada com sucesso!')
    } catch (error) {
      console.error('Erro ao adicionar atividade:', error)
      alert('Erro ao adicionar atividade. Tente novamente.')
    } finally {
      setSaving(false)
    }
  }

  async function remover(id: number) {
    if (!confirm('Tem certeza que deseja remover esta atividade?')) return

    try {
      await supabase.from('rotina').delete().eq('id', id)
      await carregar()
      alert('Atividade removida com sucesso!')
    } catch (error) {
      console.error('Erro ao remover atividade:', error)
      alert('Erro ao remover atividade. Tente novamente.')
    }
  }

  const handleDiasSemanaChange = (dia: string) => {
    const diasAtuais = novo.dias_semana || []
    const novosDias = diasAtuais.includes(dia)
      ? diasAtuais.filter(d => d !== dia)
      : [...diasAtuais, dia]
    
    setNovo({ ...novo, dias_semana: novosDias })
  }

  const getPeriodoIcon = (periodo: string) => {
    switch (periodo) {
      case 'manha': return '🌅'
      case 'tarde': return '☀️'
      case 'noite': return '🌙'
      default: return '⏰'
    }
  }

  const getPrioridadeColor = (prioridade?: string) => {
    switch (prioridade) {
      case 'alta': return 'priority-high'
      case 'media': return 'priority-medium'
      case 'baixa': return 'priority-low'
      default: return 'priority-medium'
    }
  }

  const formatHorario = (inicio?: string, fim?: string) => {
    if (!inicio && !fim) return ''
    if (inicio && fim) return `${inicio} - ${fim}`
    if (inicio) return `${inicio}`
    return ''
  }

  return (
    <div className="admin-container">
      {/* Header */}
      <div className="admin-header">
        <div className="admin-header-content">
          <div className="admin-title">
            <h1>📅 Gerenciar Rotina</h1>
            <p>Organize sua rotina diária de estudos e atividades médicas</p>
          </div>
          <div className="admin-stats">
            <div className="stat-item">
              <span className="stat-number">{items.length}</span>
              <span className="stat-label">Atividades</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{items.filter(i => i.periodo === 'manha').length}</span>
              <span className="stat-label">Manhã</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{items.filter(i => i.periodo === 'tarde').length}</span>
              <span className="stat-label">Tarde</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{items.filter(i => i.periodo === 'noite').length}</span>
              <span className="stat-label">Noite</span>
            </div>
          </div>
        </div>
      </div>

      {/* Formulário de Nova Atividade */}
      <div className="admin-section">
        <h2 className="section-title">➕ Adicionar Nova Atividade</h2>
        <div className="routine-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="periodo-select" className="form-label">
                Período *
              </label>
              <select
                id="periodo-select"
                value={novo.periodo}
                onChange={(e) => setNovo({ ...novo, periodo: e.target.value as any })}
                className="form-select"
                disabled={saving}
              >
                <option value="manha">🌅 Manhã</option>
                <option value="tarde">☀️ Tarde</option>
                <option value="noite">🌙 Noite</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="categoria-select" className="form-label">
                Categoria
              </label>
              <select
                id="categoria-select"
                value={novo.categoria}
                onChange={(e) => setNovo({ ...novo, categoria: e.target.value })}
                className="form-select"
                disabled={saving}
              >
                <option value="">Selecione uma categoria</option>
                {categorias.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="prioridade-select" className="form-label">
                Prioridade
              </label>
              <select
                id="prioridade-select"
                value={novo.prioridade}
                onChange={(e) => setNovo({ ...novo, prioridade: e.target.value as any })}
                className="form-select"
                disabled={saving}
              >
                <option value="baixa">🟢 Baixa</option>
                <option value="media">🟡 Média</option>
                <option value="alta">🔴 Alta</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="horario-inicio" className="form-label">
                Horário de Início
              </label>
              <input
                id="horario-inicio"
                type="time"
                value={novo.horario_inicio}
                onChange={(e) => setNovo({ ...novo, horario_inicio: e.target.value })}
                className="form-input"
                disabled={saving}
              />
            </div>

            <div className="form-group">
              <label htmlFor="horario-fim" className="form-label">
                Horário de Fim
              </label>
              <input
                id="horario-fim"
                type="time"
                value={novo.horario_fim}
                onChange={(e) => setNovo({ ...novo, horario_fim: e.target.value })}
                className="form-input"
                disabled={saving}
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="descricao-input" className="form-label">
                Descrição da Atividade *
              </label>
              <input
                id="descricao-input"
                type="text"
                placeholder="Ex: Estudar anatomia cardiovascular"
                value={novo.descricao}
                onChange={(e) => setNovo({ ...novo, descricao: e.target.value })}
                className="form-input"
                disabled={saving}
              />
            </div>

            <div className="form-group full-width">
              <label className="form-label">Dias da Semana</label>
              <div className="checkbox-group">
                {diasSemana.map((dia) => (
                  <label key={dia} className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={novo.dias_semana?.includes(dia) || false}
                      onChange={() => handleDiasSemanaChange(dia)}
                      disabled={saving}
                    />
                    <span>{dia}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="observacoes-input" className="form-label">
                Observações
              </label>
              <textarea
                id="observacoes-input"
                placeholder="Adicione observações ou detalhes adicionais"
                value={novo.observacoes}
                onChange={(e) => setNovo({ ...novo, observacoes: e.target.value })}
                className="form-textarea"
                rows={3}
                disabled={saving}
              />
            </div>
          </div>

          <button
            onClick={adicionar}
            disabled={saving || !novo.descricao?.trim()}
            className="btn-primary"
          >
            {saving ? '💾 Salvando...' : '➕ Adicionar Atividade'}
          </button>
        </div>
      </div>

      {/* Lista de Atividades */}
      <div className="admin-section">
        <h2 className="section-title">📋 Rotina Atual</h2>
        
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Carregando rotina...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📅</div>
            <h3>Nenhuma atividade encontrada</h3>
            <p>Adicione a primeira atividade à sua rotina usando o formulário acima.</p>
          </div>
        ) : (
          <div className="routine-list">
            {['manha', 'tarde', 'noite'].map((periodo) => {
              const atividadesPeriodo = items.filter(item => item.periodo === periodo)
              if (atividadesPeriodo.length === 0) return null

              return (
                <div key={periodo} className="period-section">
                  <h3 className="period-title">
                    {getPeriodoIcon(periodo)} {periodo.charAt(0).toUpperCase() + periodo.slice(1)}
                    <span className="period-count">({atividadesPeriodo.length})</span>
                  </h3>
                  
                  <div className="activities-list">
                    {atividadesPeriodo.map((item) => (
                      <div key={item.id} className="activity-item">
                        <div className="activity-header">
                          <div className="activity-main">
                            <h4 className="activity-title">{item.descricao}</h4>
                            {formatHorario(item.horario_inicio, item.horario_fim) && (
                              <span className="activity-time">
                                ⏰ {formatHorario(item.horario_inicio, item.horario_fim)}
                              </span>
                            )}
                          </div>
                          
                          <div className="activity-badges">
                            {item.categoria && (
                              <span className="badge category-badge">{item.categoria}</span>
                            )}
                            {item.prioridade && (
                              <span className={`badge priority-badge ${getPrioridadeColor(item.prioridade)}`}>
                                {item.prioridade}
                              </span>
                            )}
                          </div>
                        </div>

                        {item.dias_semana && item.dias_semana.length > 0 && (
                          <div className="activity-days">
                            <span className="days-label">📅 Dias:</span>
                            {item.dias_semana.map((dia) => (
                              <span key={dia} className="day-badge">{dia}</span>
                            ))}
                          </div>
                        )}

                        {item.observacoes && (
                          <div className="activity-notes">
                            <span className="notes-label">📝 Observações:</span>
                            <p>{item.observacoes}</p>
                          </div>
                        )}

                        <div className="activity-actions">
                          <button
                            onClick={() => remover(item.id)}
                            className="btn-danger"
                            title="Remover atividade"
                          >
                            🗑️ Remover
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}