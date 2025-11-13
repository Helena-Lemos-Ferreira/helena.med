// src/app/rotina/page.tsx
import { createClientServer } from '@/lib/supabaseServer'
export const metadata = { title: 'Rotina' }

export default async function RotinaPage() {
  const supabase = createClientServer()
  const { data } = await supabase
    .from('rotina')
    .select('*')
    .order('ordem', { ascending: true })
  return (
    <section className="card">
      <h2>Rotina</h2>
      <ul>
        {data?.map((r)=>(
          <li key={r.id}>
            <span className="badge">{r.periodo}</span> {r.descricao}
          </li>
        ))}
      </ul>
    </section>
  )
}