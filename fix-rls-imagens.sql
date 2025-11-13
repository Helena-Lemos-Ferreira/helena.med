-- =====================================================
-- SCRIPT COMPLETO PARA CORRIGIR RLS DA TABELA IMAGENS
-- =====================================================

-- 1. REMOVER TODAS AS POLÍTICAS EXISTENTES (se existirem)
DROP POLICY IF EXISTS "Usuários autenticados podem inserir imagens" ON imagens;
DROP POLICY IF EXISTS "Usuários autenticados podem atualizar imagens" ON imagens;
DROP POLICY IF EXISTS "Usuários autenticados podem deletar imagens" ON imagens;
DROP POLICY IF EXISTS "Permitir leitura pública de imagens" ON imagens;
DROP POLICY IF EXISTS "Permitir inserção de imagens para todos" ON imagens;
DROP POLICY IF EXISTS "Permitir atualização de imagens para todos" ON imagens;
DROP POLICY IF EXISTS "Permitir exclusão de imagens para todos" ON imagens;

-- 2. VERIFICAR SE RLS ESTÁ HABILITADO
ALTER TABLE imagens ENABLE ROW LEVEL SECURITY;

-- 3. CRIAR POLÍTICAS PÚBLICAS (SEM AUTENTICAÇÃO)
CREATE POLICY "public_read_imagens" ON imagens
    FOR SELECT USING (true);

CREATE POLICY "public_insert_imagens" ON imagens
    FOR INSERT WITH CHECK (true);

CREATE POLICY "public_update_imagens" ON imagens
    FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "public_delete_imagens" ON imagens
    FOR DELETE USING (true);

-- 4. VERIFICAR PERMISSÕES DA TABELA
GRANT ALL ON imagens TO anon;
GRANT ALL ON imagens TO authenticated;
GRANT ALL ON imagens TO service_role;

-- 5. VERIFICAR PERMISSÕES DA SEQUÊNCIA (para o campo id)
GRANT USAGE, SELECT ON SEQUENCE imagens_id_seq TO anon;
GRANT USAGE, SELECT ON SEQUENCE imagens_id_seq TO authenticated;
GRANT USAGE, SELECT ON SEQUENCE imagens_id_seq TO service_role;

-- 6. VERIFICAR CONFIGURAÇÃO FINAL
SELECT 
    schemaname,
    tablename,
    rowsecurity
FROM pg_tables 
WHERE tablename = 'imagens';

-- 7. LISTAR POLÍTICAS CRIADAS
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual,
    with_check
FROM pg_policies 
WHERE tablename = 'imagens';

-- =====================================================
-- INSTRUÇÕES DE USO:
-- 1. Copie todo este código
-- 2. Acesse seu Supabase Dashboard
-- 3. Vá para SQL Editor
-- 4. Cole e execute este script
-- 5. Teste o upload novamente
-- =====================================================