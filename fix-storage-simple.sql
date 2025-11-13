-- =====================================================
-- SCRIPT SIMPLIFICADO PARA STORAGE - SEM PRIVILÉGIOS DE OWNER
-- =====================================================
-- Foca apenas no bucket helena, sem modificar tabelas do sistema
-- =====================================================

-- 1. VERIFICAR SE O BUCKET HELENA EXISTE
SELECT id, name, public FROM storage.buckets WHERE name = 'helena';

-- 2. CRIAR/ATUALIZAR BUCKET HELENA (se necessário)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('helena', 'helena', true, 52428800, ARRAY['image/*'])
ON CONFLICT (id) DO UPDATE SET
    public = true,
    file_size_limit = 52428800,
    allowed_mime_types = ARRAY['image/*'];

-- 3. REMOVER POLÍTICAS EXISTENTES APENAS PARA O BUCKET HELENA
DROP POLICY IF EXISTS "Helena bucket public access" ON storage.objects;
DROP POLICY IF EXISTS "Helena bucket upload" ON storage.objects;
DROP POLICY IF EXISTS "Helena bucket update" ON storage.objects;
DROP POLICY IF EXISTS "Helena bucket delete" ON storage.objects;
DROP POLICY IF EXISTS "Public access helena" ON storage.objects;
DROP POLICY IF EXISTS "Public upload helena" ON storage.objects;

-- 4. CRIAR POLÍTICAS PÚBLICAS ESPECÍFICAS PARA O BUCKET HELENA
CREATE POLICY "Helena bucket public access"
ON storage.objects FOR SELECT
USING (bucket_id = 'helena');

CREATE POLICY "Helena bucket upload"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'helena');

CREATE POLICY "Helena bucket update"
ON storage.objects FOR UPDATE
USING (bucket_id = 'helena')
WITH CHECK (bucket_id = 'helena');

CREATE POLICY "Helena bucket delete"
ON storage.objects FOR DELETE
USING (bucket_id = 'helena');

-- 5. VERIFICAR POLÍTICAS CRIADAS
SELECT 
    policyname,
    cmd,
    qual,
    with_check
FROM pg_policies 
WHERE tablename = 'objects' 
AND schemaname = 'storage'
AND policyname LIKE '%helena%';

-- 6. VERIFICAR STATUS DO BUCKET
SELECT 
    id, 
    name, 
    public, 
    file_size_limit,
    allowed_mime_types
FROM storage.buckets 
WHERE name = 'helena';

-- =====================================================
-- RESULTADO ESPERADO:
-- - Bucket helena público e configurado
-- - Políticas específicas para o bucket helena
-- - Upload deve funcionar agora!
-- =====================================================

SELECT 'BUCKET HELENA CONFIGURADO - TESTE O UPLOAD!' as status;