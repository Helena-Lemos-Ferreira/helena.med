-- =====================================================
-- TESTE DIRETO NO BANCO DE DADOS
-- =====================================================
-- Para isolar se o problema é no banco ou no storage
-- =====================================================

-- 1. VERIFICAR ESTRUTURA DA TABELA
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_name = 'imagens'
ORDER BY ordinal_position;

-- 2. VERIFICAR STATUS RLS DA TABELA
SELECT 
    schemaname,
    tablename,
    rowsecurity as rls_enabled
FROM pg_tables 
WHERE tablename = 'imagens';

-- 3. TESTE DE INSERÇÃO SIMPLES
INSERT INTO imagens (
    url, 
    alt, 
    categoria, 
    descricao, 
    ordem, 
    data_upload, 
    tamanho, 
    tipo
) VALUES (
    'https://exemplo.com/teste-direto.jpg',
    'Teste direto no banco',
    'teste',
    'Inserção direta via SQL para testar RLS',
    0,
    NOW(),
    1024,
    'image/jpeg'
);

-- 4. VERIFICAR SE A INSERÇÃO FUNCIONOU
SELECT 
    id,
    url,
    alt,
    categoria,
    created_at
FROM imagens 
WHERE alt = 'Teste direto no banco'
ORDER BY created_at DESC
LIMIT 1;

-- 5. LIMPAR TESTE (opcional)
-- DELETE FROM imagens WHERE alt = 'Teste direto no banco';

-- =====================================================
-- RESULTADOS ESPERADOS:
-- - Se a inserção funcionar: problema é no STORAGE
-- - Se a inserção falhar: problema é no RLS da TABELA
-- =====================================================

SELECT 'TESTE DE INSERÇÃO DIRETA CONCLUÍDO!' as status;