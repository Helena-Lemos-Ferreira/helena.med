-- =====================================================
-- SCRIPT PARA ADICIONAR CAMPO DE SENHA NA TABELA TRABALHOS
-- =====================================================
-- Adiciona campo password para proteção de arquivos
-- =====================================================

-- 1. VERIFICAR ESTRUTURA ATUAL DA TABELA
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'trabalhos' 
ORDER BY ordinal_position;

-- 2. ADICIONAR CAMPO PASSWORD SE NÃO EXISTIR
DO $$ 
BEGIN
    -- Adicionar coluna password se não existir
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'trabalhos' AND column_name = 'password') THEN
        ALTER TABLE trabalhos ADD COLUMN password TEXT;
        RAISE NOTICE 'Campo password adicionado à tabela trabalhos';
    ELSE
        RAISE NOTICE 'Campo password já existe na tabela trabalhos';
    END IF;
END $$;

-- 3. VERIFICAR SE O CAMPO FOI ADICIONADO
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'trabalhos' 
AND column_name = 'password';

-- 4. VERIFICAR ALGUNS REGISTROS EXISTENTES
SELECT id, titulo, password 
FROM trabalhos 
LIMIT 5;

-- =====================================================
-- RESULTADO ESPERADO:
-- - Campo password (TEXT, nullable) adicionado à tabela trabalhos
-- - Registros existentes terão password = NULL (acesso livre)
-- - Novos registros podem ter password definida pelo admin
-- =====================================================

SELECT 'CAMPO PASSWORD ADICIONADO À TABELA TRABALHOS!' as status;