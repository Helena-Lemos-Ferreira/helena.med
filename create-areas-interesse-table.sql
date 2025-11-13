-- SCRIPT: Criar tabela de Áreas de Interesse
-- Descrição: Permite gerenciar áreas de interesse dinamicamente no painel administrativo

-- 1. VERIFICAR SE A TABELA JÁ EXISTE
SELECT EXISTS (
    SELECT FROM information_schema.tables 
    WHERE table_schema = 'public' 
    AND table_name = 'areas_interesse'
);

-- 2. CRIAR TABELA AREAS_INTERESSE
CREATE TABLE IF NOT EXISTS areas_interesse (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    slug VARCHAR(255) UNIQUE NOT NULL,
    ordem INTEGER DEFAULT 0,
    ativo BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. CRIAR ÍNDICES PARA PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_areas_interesse_slug ON areas_interesse(slug);
CREATE INDEX IF NOT EXISTS idx_areas_interesse_ordem ON areas_interesse(ordem);
CREATE INDEX IF NOT EXISTS idx_areas_interesse_ativo ON areas_interesse(ativo);

-- 4. INSERIR DADOS INICIAIS (baseado no array atual)
INSERT INTO areas_interesse (titulo, descricao, slug, ordem, ativo) VALUES
('Anatomia Humana', 'Estudo da estrutura do corpo humano, incluindo sistemas, órgãos, tecidos e células. Fundamental para compreender o funcionamento do organismo.', 'anatomia-humana', 1, true),
('Fisiologia', 'Ciência que estuda as funções dos organismos vivos e seus sistemas. Compreende como o corpo funciona em condições normais.', 'fisiologia', 2, true),
('Patologia', 'Estudo das doenças, suas causas, desenvolvimento, alterações estruturais e funcionais que produzem nos organismos.', 'patologia', 3, true),
('Farmacologia', 'Ciência que estuda os medicamentos, suas propriedades, efeitos, mecanismos de ação e interações no organismo.', 'farmacologia', 4, true),
('Clínica Médica', 'Especialidade médica que trata de pacientes adultos, atuando principalmente em ambiente hospitalar, com foco no diagnóstico e tratamento.', 'clinica-medica', 5, true)
ON CONFLICT (slug) DO NOTHING;

-- 5. HABILITAR RLS (Row Level Security)
ALTER TABLE areas_interesse ENABLE ROW LEVEL SECURITY;

-- 6. CRIAR POLÍTICAS DE SEGURANÇA
-- Política para leitura pública (qualquer pessoa pode ver áreas ativas)
CREATE POLICY "Áreas de interesse são visíveis publicamente" ON areas_interesse
    FOR SELECT USING (ativo = true);

-- Política para administradores (assumindo que existe autenticação)
-- CREATE POLICY "Administradores podem gerenciar áreas de interesse" ON areas_interesse
--     FOR ALL USING (auth.role() = 'authenticated');

-- 7. VERIFICAR SE OS DADOS FORAM INSERIDOS
SELECT 
    id, 
    titulo, 
    slug, 
    ordem, 
    ativo,
    created_at
FROM areas_interesse 
ORDER BY ordem;

-- 8. CONTAR REGISTROS
SELECT COUNT(*) as total_areas FROM areas_interesse;