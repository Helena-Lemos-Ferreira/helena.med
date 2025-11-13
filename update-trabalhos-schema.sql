-- Script para adicionar campos de arquivo na tabela trabalhos
-- Execute este script no SQL Editor do Supabase

-- Adicionar colunas para armazenar informações do arquivo
DO $$ 
BEGIN
    -- Adicionar coluna file_url se não existir
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'file_url') THEN
        ALTER TABLE trabalhos ADD COLUMN file_url TEXT;
    END IF;
    
    -- Adicionar coluna file_name se não existir
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'file_name') THEN
        ALTER TABLE trabalhos ADD COLUMN file_name TEXT;
    END IF;
    
    -- Adicionar coluna file_size se não existir (para controle de tamanho)
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'file_size') THEN
        ALTER TABLE trabalhos ADD COLUMN file_size INTEGER;
    END IF;
    
    -- Adicionar coluna file_type se não existir (para controle de tipo)
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'file_type') THEN
        ALTER TABLE trabalhos ADD COLUMN file_type TEXT;
    END IF;
END $$;

-- Verificar se as colunas foram criadas
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'trabalhos' 
AND column_name IN ('file_url', 'file_name', 'file_size', 'file_type')
ORDER BY column_name;

-- Criar índice para melhor performance nas consultas por arquivo
CREATE INDEX IF NOT EXISTS idx_trabalhos_file_url ON trabalhos(file_url) WHERE file_url IS NOT NULL;

SELECT 'Schema da tabela trabalhos atualizado com sucesso!' as status;