-- =====================================================
-- SCRIPT PARA VERIFICAR BUCKET DE STORAGE
-- =====================================================

-- 1. VERIFICAR SE O BUCKET 'helena' EXISTE
SELECT 
    id,
    name,
    owner,
    created_at,
    updated_at,
    public
FROM storage.buckets 
WHERE name = 'helena';

-- 2. VERIFICAR POLÍTICAS DO STORAGE BUCKET
SELECT 
    id,
    name,
    bucket_id,
    definition,
    check_expression
FROM storage.policies 
WHERE bucket_id = 'helena';

-- 3. LISTAR TODAS AS POLÍTICAS DE STORAGE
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
WHERE schemaname = 'storage'
ORDER BY tablename, policyname;

-- 4. VERIFICAR RLS NAS TABELAS DE STORAGE
SELECT 
    schemaname,
    tablename,
    rowsecurity
FROM pg_tables 
WHERE schemaname = 'storage';

-- =====================================================
-- COMANDOS PARA CRIAR/CORRIGIR BUCKET (se necessário)
-- =====================================================

-- Criar bucket se não existir (descomente se necessário)
/*
INSERT INTO storage.buckets (id, name, public)
VALUES ('helena', 'helena', true);
*/

-- Criar políticas de storage públicas (descomente se necessário)
/*
CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING (bucket_id = 'helena');
CREATE POLICY "Public Upload" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'helena');
CREATE POLICY "Public Update" ON storage.objects FOR UPDATE USING (bucket_id = 'helena');
CREATE POLICY "Public Delete" ON storage.objects FOR DELETE USING (bucket_id = 'helena');
*/

-- =====================================================
-- INSTRUÇÕES:
-- 1. Execute este script no SQL Editor do Supabase
-- 2. Verifique se o bucket 'helena' existe e está público
-- 3. Verifique se há políticas de storage configuradas
-- =====================================================