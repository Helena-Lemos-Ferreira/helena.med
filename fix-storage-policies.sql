-- =====================================================
-- SCRIPT PARA CORRIGIR POLÍTICAS DE STORAGE
-- =====================================================
-- O problema está no STORAGE BUCKET, não na tabela!
-- =====================================================

-- 1. VERIFICAR SE O BUCKET EXISTE
SELECT id, name, public FROM storage.buckets WHERE name = 'helena';

-- 2. CRIAR BUCKET SE NÃO EXISTIR
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('helena', 'helena', true, 52428800, NULL)
ON CONFLICT (id) DO UPDATE SET
    public = true,
    file_size_limit = 52428800;

-- 3. REMOVER TODAS AS POLÍTICAS EXISTENTES DO STORAGE
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
DROP POLICY IF EXISTS "Public Upload" ON storage.objects;
DROP POLICY IF EXISTS "Public Update" ON storage.objects;
DROP POLICY IF EXISTS "Public Delete" ON storage.objects;
DROP POLICY IF EXISTS "Helena bucket public access" ON storage.objects;
DROP POLICY IF EXISTS "Helena bucket upload" ON storage.objects;
DROP POLICY IF EXISTS "Helena bucket update" ON storage.objects;
DROP POLICY IF EXISTS "Helena bucket delete" ON storage.objects;

-- 4. DESABILITAR RLS NO STORAGE (TEMPORARIAMENTE)
ALTER TABLE storage.objects DISABLE ROW LEVEL SECURITY;
ALTER TABLE storage.buckets DISABLE ROW LEVEL SECURITY;

-- 5. GARANTIR PERMISSÕES NO STORAGE
GRANT ALL ON storage.objects TO anon;
GRANT ALL ON storage.objects TO authenticated;
GRANT ALL ON storage.objects TO service_role;

GRANT ALL ON storage.buckets TO anon;
GRANT ALL ON storage.buckets TO authenticated;
GRANT ALL ON storage.buckets TO service_role;

-- 6. VERIFICAR STATUS FINAL
SELECT 
    schemaname,
    tablename,
    rowsecurity as rls_enabled
FROM pg_tables 
WHERE schemaname = 'storage';

-- 7. VERIFICAR BUCKET
SELECT id, name, public, file_size_limit FROM storage.buckets WHERE name = 'helena';

-- =====================================================
-- PARA REABILITAR RLS NO STORAGE DEPOIS (se necessário):
-- 
-- ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE storage.buckets ENABLE ROW LEVEL SECURITY;
-- 
-- E criar políticas específicas para o bucket helena
-- =====================================================

SELECT 'STORAGE RLS DESABILITADO - TESTE O UPLOAD AGORA!' as status;