// src/app/galeria/page.tsx
import { createClientServer } from '@/lib/supabaseServer'
export const metadata = { title: 'Galeria' }

export default async function GaleriaPage() {
  const supabase = createClientServer()
  const { data } = await supabase
    .from('imagens')
    .select('*')
    .order('ordem', { ascending: true })
  return (
    <section className="grid cols-3">
      {data?.map((img)=>(
        <div key={img.id} className="card">
          <img src={img.url} alt={img.alt || ''} style={{width:'100%',borderRadius:8}} />
          {img.alt ? <div style={{marginTop:8,color:'#9aa3af'}}>{img.alt}</div> : null}
        </div>
      ))}
    </section>
  )
}