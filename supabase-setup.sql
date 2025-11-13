-- Script SQL completo para configurar todas as tabelas do sistema
-- Execute este script no SQL Editor do Supabase

-- ========================================
-- TABELA PERFIS
-- ========================================
CREATE TABLE IF NOT EXISTS perfis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL DEFAULT 'Helena Lemos',
  headline TEXT DEFAULT 'Estudante de Medicina',
  bio TEXT,
  semestre TEXT DEFAULT '2º semestre',
  cv_url TEXT,
  email_contato TEXT DEFAULT 'contato@helena.med.br',
  instagram TEXT,
  linkedin TEXT,
  telefone TEXT,
  cidade TEXT,
  universidade TEXT DEFAULT 'Uni-FACEF',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Adicionar colunas faltantes na tabela perfis
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'perfis' AND column_name = 'telefone') THEN
        ALTER TABLE perfis ADD COLUMN telefone TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'perfis' AND column_name = 'cidade') THEN
        ALTER TABLE perfis ADD COLUMN cidade TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'perfis' AND column_name = 'universidade') THEN
        ALTER TABLE perfis ADD COLUMN universidade TEXT DEFAULT 'Uni-FACEF';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'perfis' AND column_name = 'created_at') THEN
        ALTER TABLE perfis ADD COLUMN created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'perfis' AND column_name = 'updated_at') THEN
        ALTER TABLE perfis ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
END $$;

-- ========================================
-- TABELA TIMELINE
-- ========================================
CREATE TABLE IF NOT EXISTS timeline (
  id SERIAL PRIMARY KEY,
  periodo TEXT NOT NULL,
  titulo TEXT NOT NULL,
  descricao TEXT,
  ordem INTEGER DEFAULT 0,
  tipo TEXT DEFAULT 'academico',
  data_inicio DATE,
  data_fim DATE,
  instituicao TEXT,
  localizacao TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Adicionar colunas faltantes na tabela timeline
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'timeline' AND column_name = 'tipo') THEN
        ALTER TABLE timeline ADD COLUMN tipo TEXT DEFAULT 'academico';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'timeline' AND column_name = 'data_inicio') THEN
        ALTER TABLE timeline ADD COLUMN data_inicio DATE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'timeline' AND column_name = 'data_fim') THEN
        ALTER TABLE timeline ADD COLUMN data_fim DATE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'timeline' AND column_name = 'instituicao') THEN
        ALTER TABLE timeline ADD COLUMN instituicao TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'timeline' AND column_name = 'localizacao') THEN
        ALTER TABLE timeline ADD COLUMN localizacao TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'timeline' AND column_name = 'created_at') THEN
        ALTER TABLE timeline ADD COLUMN created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'timeline' AND column_name = 'updated_at') THEN
        ALTER TABLE timeline ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
END $$;

-- ========================================
-- TABELA ROTINA
-- ========================================
CREATE TABLE IF NOT EXISTS rotina (
  id SERIAL PRIMARY KEY,
  periodo TEXT NOT NULL CHECK (periodo IN ('manha', 'tarde', 'noite')),
  descricao TEXT NOT NULL,
  ordem INTEGER DEFAULT 0,
  horario_inicio TIME,
  horario_fim TIME,
  categoria TEXT,
  prioridade TEXT DEFAULT 'media' CHECK (prioridade IN ('baixa', 'media', 'alta')),
  dias_semana TEXT[],
  observacoes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Adicionar colunas faltantes na tabela rotina
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'rotina' AND column_name = 'horario_inicio') THEN
        ALTER TABLE rotina ADD COLUMN horario_inicio TIME;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'rotina' AND column_name = 'horario_fim') THEN
        ALTER TABLE rotina ADD COLUMN horario_fim TIME;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'rotina' AND column_name = 'categoria') THEN
        ALTER TABLE rotina ADD COLUMN categoria TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'rotina' AND column_name = 'prioridade') THEN
        ALTER TABLE rotina ADD COLUMN prioridade TEXT DEFAULT 'media';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'rotina' AND column_name = 'dias_semana') THEN
        ALTER TABLE rotina ADD COLUMN dias_semana TEXT[];
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'rotina' AND column_name = 'observacoes') THEN
        ALTER TABLE rotina ADD COLUMN observacoes TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'rotina' AND column_name = 'created_at') THEN
        ALTER TABLE rotina ADD COLUMN created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'rotina' AND column_name = 'updated_at') THEN
        ALTER TABLE rotina ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
END $$;

-- ========================================
-- TABELA TRABALHOS
-- ========================================
CREATE TABLE IF NOT EXISTS trabalhos (
  id SERIAL PRIMARY KEY,
  tipo TEXT NOT NULL DEFAULT 'Resumo' CHECK (tipo IN ('Resumo', 'Poster', 'Extensão', 'Artigo', 'TCC', 'Monografia', 'Pesquisa', 'Outro')),
  titulo TEXT NOT NULL,
  resumo TEXT,
  link TEXT,
  ordem INTEGER DEFAULT 0,
  autores TEXT,
  orientador TEXT,
  instituicao TEXT,
  data_publicacao DATE,
  revista_evento TEXT,
  status TEXT DEFAULT 'em_andamento' CHECK (status IN ('publicado', 'em_andamento', 'submetido', 'aprovado')),
  tags TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Adicionar colunas faltantes na tabela trabalhos
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'autores') THEN
        ALTER TABLE trabalhos ADD COLUMN autores TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'orientador') THEN
        ALTER TABLE trabalhos ADD COLUMN orientador TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'instituicao') THEN
        ALTER TABLE trabalhos ADD COLUMN instituicao TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'data_publicacao') THEN
        ALTER TABLE trabalhos ADD COLUMN data_publicacao DATE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'revista_evento') THEN
        ALTER TABLE trabalhos ADD COLUMN revista_evento TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'status') THEN
        ALTER TABLE trabalhos ADD COLUMN status TEXT DEFAULT 'em_andamento';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'tags') THEN
        ALTER TABLE trabalhos ADD COLUMN tags TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'created_at') THEN
        ALTER TABLE trabalhos ADD COLUMN created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'updated_at') THEN
        ALTER TABLE trabalhos ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
END $$;

-- ========================================
-- TABELA IMAGENS
-- ========================================
CREATE TABLE IF NOT EXISTS imagens (
  id SERIAL PRIMARY KEY,
  url TEXT NOT NULL,
  alt TEXT,
  ordem INTEGER DEFAULT 0,
  categoria TEXT DEFAULT 'Outros',
  descricao TEXT,
  data_upload TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  tamanho INTEGER,
  tipo TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Adicionar colunas faltantes na tabela imagens
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'imagens' AND column_name = 'categoria') THEN
        ALTER TABLE imagens ADD COLUMN categoria TEXT DEFAULT 'Outros';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'imagens' AND column_name = 'descricao') THEN
        ALTER TABLE imagens ADD COLUMN descricao TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'imagens' AND column_name = 'data_upload') THEN
        ALTER TABLE imagens ADD COLUMN data_upload TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'imagens' AND column_name = 'tamanho') THEN
        ALTER TABLE imagens ADD COLUMN tamanho INTEGER;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'imagens' AND column_name = 'tipo') THEN
        ALTER TABLE imagens ADD COLUMN tipo TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'imagens' AND column_name = 'created_at') THEN
        ALTER TABLE imagens ADD COLUMN created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'imagens' AND column_name = 'updated_at') THEN
        ALTER TABLE imagens ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
END $$;

-- ========================================
-- CONFIGURAR ROW LEVEL SECURITY (RLS)
-- ========================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE perfis ENABLE ROW LEVEL SECURITY;
ALTER TABLE timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE rotina ENABLE ROW LEVEL SECURITY;
ALTER TABLE trabalhos ENABLE ROW LEVEL SECURITY;
ALTER TABLE imagens ENABLE ROW LEVEL SECURITY;

-- Remover políticas existentes (para evitar conflitos)
DROP POLICY IF EXISTS "Perfis são públicos para leitura" ON perfis;
DROP POLICY IF EXISTS "Usuários autenticados podem atualizar perfis" ON perfis;
DROP POLICY IF EXISTS "Timeline é pública para leitura" ON timeline;
DROP POLICY IF EXISTS "Usuários autenticados podem gerenciar timeline" ON timeline;
DROP POLICY IF EXISTS "Rotina é pública para leitura" ON rotina;
DROP POLICY IF EXISTS "Usuários autenticados podem gerenciar rotina" ON rotina;
DROP POLICY IF EXISTS "Trabalhos são públicos para leitura" ON trabalhos;
DROP POLICY IF EXISTS "Usuários autenticados podem gerenciar trabalhos" ON trabalhos;
DROP POLICY IF EXISTS "Imagens são públicas para leitura" ON imagens;
DROP POLICY IF EXISTS "Usuários autenticados podem inserir imagens" ON imagens;
DROP POLICY IF EXISTS "Usuários autenticados podem atualizar imagens" ON imagens;
DROP POLICY IF EXISTS "Usuários autenticados podem deletar imagens" ON imagens;
DROP POLICY IF EXISTS "Permitir inserção de imagens para todos" ON imagens;
DROP POLICY IF EXISTS "Permitir atualização de imagens para todos" ON imagens;
DROP POLICY IF EXISTS "Permitir exclusão de imagens para todos" ON imagens;

-- Criar políticas para PERFIS
CREATE POLICY "Perfis são públicos para leitura" ON perfis FOR SELECT USING (true);
CREATE POLICY "Usuários autenticados podem atualizar perfis" ON perfis FOR ALL USING (auth.role() = 'authenticated');

-- Criar políticas para TIMELINE
CREATE POLICY "Timeline é pública para leitura" ON timeline FOR SELECT USING (true);
CREATE POLICY "Usuários autenticados podem gerenciar timeline" ON timeline FOR ALL USING (auth.role() = 'authenticated');

-- Criar políticas para ROTINA
CREATE POLICY "Rotina é pública para leitura" ON rotina FOR SELECT USING (true);
CREATE POLICY "Usuários autenticados podem gerenciar rotina" ON rotina FOR ALL USING (auth.role() = 'authenticated');

-- Criar políticas para TRABALHOS
CREATE POLICY "Trabalhos são públicos para leitura" ON trabalhos FOR SELECT USING (true);
CREATE POLICY "Usuários autenticados podem gerenciar trabalhos" ON trabalhos FOR ALL USING (auth.role() = 'authenticated');

-- Criar políticas para IMAGENS
CREATE POLICY "Imagens são públicas para leitura" ON imagens FOR SELECT USING (true);
CREATE POLICY "Permitir inserção de imagens para todos" ON imagens FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir atualização de imagens para todos" ON imagens FOR UPDATE USING (true);
CREATE POLICY "Permitir exclusão de imagens para todos" ON imagens FOR DELETE USING (true);

-- ========================================
-- CRIAR ÍNDICES PARA PERFORMANCE
-- ========================================
CREATE INDEX IF NOT EXISTS idx_timeline_ordem ON timeline(ordem);
CREATE INDEX IF NOT EXISTS idx_timeline_tipo ON timeline(tipo);
CREATE INDEX IF NOT EXISTS idx_rotina_ordem ON rotina(ordem);
CREATE INDEX IF NOT EXISTS idx_rotina_periodo ON rotina(periodo);
CREATE INDEX IF NOT EXISTS idx_trabalhos_ordem ON trabalhos(ordem);
CREATE INDEX IF NOT EXISTS idx_trabalhos_tipo ON trabalhos(tipo);
CREATE INDEX IF NOT EXISTS idx_trabalhos_status ON trabalhos(status);
CREATE INDEX IF NOT EXISTS idx_imagens_ordem ON imagens(ordem);
CREATE INDEX IF NOT EXISTS idx_imagens_categoria ON imagens(categoria);
CREATE INDEX IF NOT EXISTS idx_imagens_data_upload ON imagens(data_upload);

-- ========================================
-- INSERIR DADOS INICIAIS (SE NÃO EXISTIREM)
-- ========================================

-- Inserir perfil padrão se não existir
INSERT INTO perfis (nome, headline, bio, semestre, email_contato, universidade)
SELECT 'Helena Lemos', 'Estudante de Medicina', 'Estudante dedicada de Medicina na Uni-FACEF', '2º semestre', 'contato@helena.med.br', 'Uni-FACEF'
WHERE NOT EXISTS (SELECT 1 FROM perfis LIMIT 1);

-- Script concluído com sucesso!
-- Agora você precisa configurar manualmente o bucket 'helena' no Supabase Dashboard:
-- 1. Vá para Storage > Buckets
-- 2. Crie um bucket chamado 'helena' 
-- 3. Torne-o público
-- 4. Configure as políticas de RLS para o bucket