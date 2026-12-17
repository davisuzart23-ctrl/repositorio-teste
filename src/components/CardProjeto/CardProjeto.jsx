import { useState } from 'react'
import Card from '../Card/Card.jsx'
import Badge from '../Badge/Badge.jsx'
import Icone from '../Icone/Icone.jsx'
import MiniProjeto from '../MiniProjeto/MiniProjeto.jsx'
import { coresDasTecnologias } from '../../data/tecnologias.js'

function CardProjeto({ id, titulo, descricao, tecnologias = [] }) {
  const [curtidas, setCurtidas] = useState(0)
  const [miniProjetoAberto, setMiniProjetoAberto] = useState(false)
 
  function curtir() {
    setCurtidas((atual) => atual + 1)
  }
 
  return (
    <>
      <Card
        className="cartao--projeto"
        onClick={() => setMiniProjetoAberto(true)}
      >
        <h3>{titulo}</h3>
        <p className="cartao__descricao">{descricao}</p>
        <div className="lista-etiquetas">
          {tecnologias.map((tec) => (
            <Badge key={tec} texto={tec} cor={coresDasTecnologias[tec]} />
          ))}
        </div>
        <div className="cartao__rodape">
          <button
            type="button"
            className="botao botao--primario"
            onClick={() => setMiniProjetoAberto(true)}
          >
            abrir mini projeto <Icone nome="seta" tamanho={18} />
          </button>
          <button
            type="button"
            className={curtidas > 0 ? 'curtir curtir--ativo' : 'curtir'}
            onClick={(evento) => {
              evento.stopPropagation()
              curtir()
            }}
            aria-label={`Curtir ${titulo}`}
          >
            <Icone nome="coracao" tamanho={18} />
            {curtidas}
          </button>
        </div>
      </Card>
      {miniProjetoAberto && (
        <MiniProjeto
          id={id}
          titulo={titulo}
          onClose={() => setMiniProjetoAberto(false)}
        />
      )}
    </>
  )
}

export default CardProjeto