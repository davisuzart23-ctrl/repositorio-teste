import { useState } from 'react'
import Button from '../Button/Button.jsx'
function Perfil({ nome, cidade, bio }) {
  const [aberto, setAberto] = useState(false)
 
  return (
    <article className="sobre__texto">
      <p>
         {aberto && <p>{bio}</p>}
      <Button variante="contorno" onClick={() => setAberto(!aberto)}>
        {aberto ? 'ler menos' : 'ler mais'}
      </Button>
        Oi, eu sou {nome}, de {cidade}, aprendendo a programar com o curso da UFRB.
      </p>
    </article>
  )
}

export default Perfil