import { useEffect, useState } from 'react'
import type { Tema } from '@quiz/tipos'

import { api } from '../services/api'

function Temas() {
  const [temas, setTemas] = useState<Tema[]>([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarTemas() {
      try {
        const response = await api.get<Tema[]>('/temas')

        setTemas(response.data)
      } catch {
        setErro('Não foi possível carregar os temas.')
      } finally {
        setLoading(false)
      }
    }

    carregarTemas()
  }, [])

  if (loading) {
    return <p>Carregando temas...</p>
  }

  if (erro) {
    return <p>{erro}</p>
  }

  return (
    <section>
      <h1>Temas disponíveis</h1>

      {temas.length === 0 && (
        <p>Nenhum tema cadastrado.</p>
      )}

      {temas.map(tema => (
        <article key={tema.id}>
          <h2>{tema.nome}</h2>
        </article>
      ))}
    </section>
  )
}

export default Temas
