import { useState } from 'react'
import Button from '../Button/Button.jsx'
function Perfil({ nome, cidade, resumo, bio }) {
  const [aberto, setAberto] = useState(false)
 
  return (
    <article className="sobre__texto">
      <p>
         {aberto && <p>{bio}</p>}
      <Button variante="contorno" onClick={() => setAberto(!aberto)}>
        {aberto ? 'ler menos' : 'ler mais'}
      </Button>
        Oi, eu sou davi nogueira{nome}, de {cidade}. {resumo}
      </p>
    </article>
  )
}

export default Perfil