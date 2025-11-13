// src/app/timeline/page.tsx
import { createClientServer } from '@/lib/supabaseServer'

export const metadata = { title: 'Linha do tempo' }

export default async function TimelinePage() {
  const supabase = createClientServer()
  const { data } = await supabase
    .from('timeline')
    .select('*')
    .order('ordem', { ascending: true })
  return (
    <section className="card">
      <h2>Linha do tempo</h2>
      <table className="table">
        <thead><tr><th>Período</th><th>Título</th><th>Descrição</th></tr></thead>
        <tbody>
        {data?.map((t) => (
          <tr key={t.id}><td>{t.periodo}</td><td>{t.titulo}</td><td>{t.descricao}</td></tr>
        ))}
        </tbody>
      </table>
    </section>
  )
}