import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const { trabalhoId, password } = await request.json()

    if (!trabalhoId) {
      return NextResponse.json({ error: 'ID do trabalho é obrigatório' }, { status: 400 })
    }

    // Buscar o trabalho no banco de dados
    const { data: trabalho, error } = await supabase
      .from('trabalhos')
      .select('id, titulo, file_url, file_name, password')
      .eq('id', trabalhoId)
      .single()

    if (error || !trabalho) {
      return NextResponse.json({ error: 'Trabalho não encontrado' }, { status: 404 })
    }

    // Verificar se o trabalho tem arquivo
    if (!trabalho.file_url) {
      return NextResponse.json({ error: 'Este trabalho não possui arquivo para download' }, { status: 404 })
    }

    // Verificar se precisa de senha
    if (trabalho.password) {
      if (!password) {
        return NextResponse.json({ 
          error: 'Senha necessária',
          requiresPassword: true 
        }, { status: 401 })
      }

      if (password !== trabalho.password) {
        return NextResponse.json({ 
          error: 'Senha incorreta',
          requiresPassword: true 
        }, { status: 401 })
      }
    }

    // Retornar URL do arquivo para download
    return NextResponse.json({
      success: true,
      downloadUrl: trabalho.file_url,
      fileName: trabalho.file_name || `${trabalho.titulo}.pdf`
    })

  } catch (error) {
    console.error('Erro no download:', error)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
  }
}