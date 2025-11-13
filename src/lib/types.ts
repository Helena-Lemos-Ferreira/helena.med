// src/lib/types.ts
export type Perfil = {
  id: string
  nome: string
  headline: string | null
  bio: string | null
  semestre: string | null
  cv_url: string | null
  email_contato: string | null
  instagram: string | null
  linkedin: string | null
}
export type Timeline = {
  id: number
  periodo: string
  titulo: string
  descricao: string | null
  ordem: number
}
export type Rotina = {
  id: number
  periodo: 'manha' | 'tarde' | 'noite'
  descricao: string
  ordem: number
}
export type Trabalho = {
  id: number
  tipo: 'Resumo'|'Poster'|'Extensão'|'Artigo'|'Outro'
  titulo: string
  resumo: string | null
  link: string | null
  ordem: number
}
export type Imagem = {
  id: number
  url: string
  alt: string | null
  ordem: number
}