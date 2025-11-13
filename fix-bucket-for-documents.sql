-- =====================================================
-- SCRIPT PARA PERMITIR UPLOAD DE PDFs E DOCUMENTOS
-- =====================================================
-- Atualiza o bucket helena para aceitar documentos além de imagens
-- =====================================================

-- 1. VERIFICAR CONFIGURAÇÃO ATUAL DO BUCKET
SELECT 
    id, 
    name, 
    public, 
    file_size_limit,
    allowed_mime_types
FROM storage.buckets 
WHERE name = 'helena';

-- 2. ATUALIZAR BUCKET PARA PERMITIR DOCUMENTOS E IMAGENS
UPDATE storage.buckets 
SET 
    allowed_mime_types = ARRAY[
        'image/*',                    -- Todas as imagens
        'application/pdf',            -- PDFs
        'application/msword',         -- DOC
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document', -- DOCX
        'application/vnd.ms-powerpoint',  -- PPT
        'application/vnd.openxmlformats-officedocument.presentationml.presentation', -- PPTX
        'text/plain',                 -- TXT
        'application/rtf'             -- RTF
    ],
    file_size_limit = 52428800        -- 50MB
WHERE name = 'helena';

-- 3. VERIFICAR SE A ATUALIZAÇÃO FOI APLICADA
SELECT 
    id, 
    name, 
    public, 
    file_size_limit,
    allowed_mime_types
FROM storage.buckets 
WHERE name = 'helena';

-- 4. VERIFICAR POLÍTICAS EXISTENTES
SELECT 
    policyname,
    cmd,
    qual,
    with_check
FROM pg_policies 
WHERE tablename = 'objects' 
AND schemaname = 'storage'
AND policyname LIKE '%helena%';

-- =====================================================
-- RESULTADO ESPERADO:
-- - Bucket helena configurado para aceitar:
--   * Imagens (image/*)
--   * PDFs (application/pdf)
--   * Documentos Word (DOC/DOCX)
--   * Arquivos de texto (TXT/RTF)
-- - Limite de 50MB por arquivo
-- =====================================================

SELECT 'BUCKET HELENA ATUALIZADO PARA DOCUMENTOS - TESTE O UPLOAD DE PDF!' as status;