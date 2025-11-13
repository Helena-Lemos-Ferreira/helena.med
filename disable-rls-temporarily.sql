-- =====================================================
-- SCRIPT PARA DESABILITAR RLS TEMPORARIAMENTE
-- =====================================================
-- ATENÇÃO: Use apenas para teste e diagnóstico!
-- Lembre-se de reabilitar RLS após identificar o problema
-- =====================================================

-- 1. DESABILITAR RLS NA TABELA IMAGENS
ALTER TABLE imagens DISABLE ROW LEVEL SECURITY;

-- 2. VERIFICAR STATUS
SELECT 
    schemaname,
    tablename,
    rowsecurity as rls_enabled
FROM pg_tables 
WHERE tablename = 'imagens';

-- 3. GARANTIR PERMISSÕES BÁSICAS
GRANT ALL ON imagens TO anon;
GRANT ALL ON imagens TO authenticated;
GRANT ALL ON imagens TO service_role;

-- 4. GARANTIR PERMISSÕES NA SEQUÊNCIA
GRANT USAGE, SELECT ON SEQUENCE imagens_id_seq TO anon;
GRANT USAGE, SELECT ON SEQUENCE imagens_id_seq TO authenticated;
GRANT USAGE, SELECT ON SEQUENCE imagens_id_seq TO service_role;

-- =====================================================
-- PARA REABILITAR RLS DEPOIS DO TESTE:
-- ALTER TABLE imagens ENABLE ROW LEVEL SECURITY;
-- 
-- E então execute novamente o script fix-rls-imagens.sql
-- =====================================================

-- TESTE DE INSERÇÃO (descomente para testar)
/*
INSERT INTO imagens (url, alt, categoria, descricao) 
VALUES (
    'https://exemplo.com/test.jpg', 
    'Imagem de teste', 
    'teste', 
    'Teste de inserção sem RLS'
);
*/

SELECT 'RLS DESABILITADO - TESTE AGORA O UPLOAD!' as status;