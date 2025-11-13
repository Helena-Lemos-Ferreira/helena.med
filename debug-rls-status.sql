-- =====================================================
-- SCRIPT DE DIAGNÓSTICO - VERIFICAR STATUS RLS
-- =====================================================

-- 1. VERIFICAR SE A TABELA IMAGENS EXISTE
SELECT 
    table_name,
    table_schema
FROM information_schema.tables 
WHERE table_name = 'imagens';

-- 2. VERIFICAR STATUS DO RLS NA TABELA
SELECT 
    schemaname,
    tablename,
    rowsecurity as rls_enabled
FROM pg_tables 
WHERE tablename = 'imagens';

-- 3. LISTAR TODAS AS POLÍTICAS ATUAIS
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd as operation,
    qual as using_expression,
    with_check as with_check_expression
FROM pg_policies 
WHERE tablename = 'imagens'
ORDER BY policyname;

-- 4. VERIFICAR PERMISSÕES DA TABELA
SELECT 
    grantee,
    privilege_type,
    is_grantable
FROM information_schema.role_table_grants 
WHERE table_name = 'imagens'
ORDER BY grantee, privilege_type;

-- 5. VERIFICAR PERMISSÕES DA SEQUÊNCIA
SELECT 
    grantee,
    privilege_type,
    is_grantable
FROM information_schema.role_usage_grants 
WHERE object_name = 'imagens_id_seq'
ORDER BY grantee, privilege_type;

-- 6. VERIFICAR ESTRUTURA DA TABELA
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_name = 'imagens'
ORDER BY ordinal_position;

-- 7. TESTAR INSERÇÃO SIMPLES (comentado para não executar automaticamente)
/*
INSERT INTO imagens (url, alt, categoria) 
VALUES ('test-url', 'test-alt', 'test-categoria');
*/

-- =====================================================
-- INSTRUÇÕES:
-- 1. Execute este script no SQL Editor do Supabase
-- 2. Analise os resultados de cada seção
-- 3. Compartilhe os resultados para diagnóstico
-- =====================================================