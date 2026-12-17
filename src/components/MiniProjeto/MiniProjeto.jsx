import { useEffect, useRef, useState } from 'react'

function MiniPortfolio() {
  return (
    <div className="mini-portfolio">
      <div className="mini-portfolio__cabecalho">
        <span className="mini-portfolio__avatar">D</span>
        <div>
          <h3>Davi Souza</h3>
          <p>Desenvolvedor em formação</p>
        </div>
      </div>
      <p>
        Crio páginas web acessíveis e responsivas enquanto aprendo React,
        JavaScript e CSS.
      </p>
      <div className="mini-portfolio__habilidades">
        <span>HTML</span>
        <span>CSS</span>
        <span>React</span>
      </div>
      <a href="mailto:davisuzart23@gmail.com">falar comigo</a>
    </div>
  )
}

function MiniFormulario() {
  const [enviado, setEnviado] = useState(false)

  function enviar(evento) {
    evento.preventDefault()
    setEnviado(true)
  }

  return (
    <form className="mini-formulario" onSubmit={enviar}>
      <label htmlFor="mini-nome">Seu nome</label>
      <input id="mini-nome" name="nome" required placeholder="Digite seu nome" />
      <label htmlFor="mini-email">Seu e-mail</label>
      <input
        id="mini-email"
        name="email"
        type="email"
        required
        placeholder="voce@email.com"
      />
      <button type="submit" className="botao botao--primario">
        enviar formulário
      </button>
      {enviado && (
        <p className="mini-feedback" role="status">
          Formulário enviado com sucesso!
        </p>
      )}
    </form>
  )
}

function MiniDado() {
  const [escolha, setEscolha] = useState(1)
  const [resultado, setResultado] = useState(null)
  const [rolando, setRolando] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function girar() {
    clearTimeout(timer.current)
    setRolando(true)
    setResultado(null)
    timer.current = setTimeout(() => {
      setResultado(Math.floor(Math.random() * 6) + 1)
      setRolando(false)
    }, 900)
  }

  return (
    <div className="mini-dado">
      <p>Escolha o número que você acha que vai sair:</p>
      <div className="mini-dado__numeros">
        {[1, 2, 3, 4, 5, 6].map((numero) => (
          <button
            type="button"
            key={numero}
            className={escolha === numero ? 'mini-dado__numero ativo' : 'mini-dado__numero'}
            onClick={() => setEscolha(numero)}
          >
            {numero}
          </button>
        ))}
      </div>
      <button type="button" className="botao botao--primario" onClick={girar}>
        girar dado
      </button>
      <div className={rolando ? 'mini-dado__face rolando' : 'mini-dado__face'} aria-live="polite">
        {resultado ?? '?'}
      </div>
      {!rolando && resultado !== null && (
        <p className="mini-feedback">
          {resultado === escolha
            ? `Você acertou! O dado caiu em ${resultado}.`
            : `O dado caiu em ${resultado}. Você escolheu ${escolha}.`}
        </p>
      )}
    </div>
  )
}

function embaralharCartas() {
  return [1, 2, 3, 4, 1, 2, 3, 4]
    .map((valor) => ({ valor, ordem: Math.random() }))
    .sort((a, b) => a.ordem - b.ordem)
    .map(({ valor }) => valor)
}

function JogoMemoria() {
  const [cartas, setCartas] = useState(embaralharCartas)
  const [selecionadas, setSelecionadas] = useState([])
  const [pares, setPares] = useState([])
  const [movimentos, setMovimentos] = useState(0)

  useEffect(() => {
    if (selecionadas.length !== 2) return undefined

    const timer = setTimeout(() => {
      if (cartas[selecionadas[0]] === cartas[selecionadas[1]]) {
        setPares((atuais) => [...atuais, cartas[selecionadas[0]]])
      }
      setSelecionadas([])
    }, 700)

    return () => clearTimeout(timer)
  }, [cartas, selecionadas])

  function virar(indice) {
    if (
      selecionadas.length === 2 ||
      selecionadas.includes(indice) ||
      pares.includes(cartas[indice])
    ) {
      return
    }
    setSelecionadas((atuais) => [...atuais, indice])
    if (selecionadas.length === 1) setMovimentos((valor) => valor + 1)
  }

  function reiniciar() {
    setCartas(embaralharCartas())
    setSelecionadas([])
    setPares([])
    setMovimentos(0)
  }

  return (
    <div className="jogo-memoria">
      <p>Movimentos: {movimentos}</p>
      <div className="jogo-memoria__grade">
        {cartas.map((valor, indice) => {
          const aberta = selecionadas.includes(indice) || pares.includes(valor)
          return (
            <button
              type="button"
              key={`${valor}-${indice}`}
              className={aberta ? 'jogo-memoria__carta aberta' : 'jogo-memoria__carta'}
              onClick={() => virar(indice)}
              aria-label={aberta ? `Carta ${valor}` : 'Carta escondida'}
            >
              {aberta ? valor : '?'}
            </button>
          )
        })}
      </div>
      {pares.length === 4 && <p className="mini-feedback">Você encontrou todos os pares!</p>}
      <button type="button" className="botao botao--contorno" onClick={reiniciar}>
        reiniciar
      </button>
    </div>
  )
}

function TesteReacao() {
  const [estado, setEstado] = useState('inicio')
  const [tempo, setTempo] = useState(null)
  const inicio = useRef(0)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function iniciar() {
    clearTimeout(timer.current)
    setEstado('espera')
    setTempo(null)
    timer.current = setTimeout(() => {
      inicio.current = performance.now()
      setEstado('agora')
    }, 1000 + Math.random() * 2000)
  }

  function reagir() {
    if (estado === 'espera') {
      clearTimeout(timer.current)
      setEstado('cedo')
    } else if (estado === 'agora') {
      setTempo(Math.round(performance.now() - inicio.current))
      setEstado('resultado')
    }
  }

  return (
    <div className="teste-reacao">
      {estado === 'inicio' && (
        <button type="button" className="botao botao--primario" onClick={iniciar}>
          começar
        </button>
      )}
      {estado === 'espera' && (
        <button type="button" className="teste-reacao__area espera" onClick={reagir}>
          Espere ficar verde...
        </button>
      )}
      {estado === 'agora' && (
        <button type="button" className="teste-reacao__area agora" onClick={reagir}>
          Clique agora!
        </button>
      )}
      {estado === 'cedo' && (
        <>
          <p className="mini-feedback">Você clicou cedo demais!</p>
          <button type="button" className="botao botao--contorno" onClick={iniciar}>
            tentar novamente
          </button>
        </>
      )}
      {estado === 'resultado' && (
        <>
          <p className="mini-feedback">Sua reação foi de {tempo} ms!</p>
          <button type="button" className="botao botao--contorno" onClick={iniciar}>
            jogar novamente
          </button>
        </>
      )}
    </div>
  )
}

function AdivinheNumero() {
  const [secreto, setSecreto] = useState(() => Math.floor(Math.random() * 10) + 1)
  const [palpite, setPalpite] = useState('')
  const [mensagem, setMensagem] = useState('')

  function verificar(evento) {
    evento.preventDefault()
    const numero = Number(palpite)
    if (!numero) {
      setMensagem('Digite um número de 1 a 10.')
    } else if (numero === secreto) {
      setMensagem(`Acertou! O número era ${secreto}.`)
    } else {
      setMensagem(numero < secreto ? 'Tente um número maior.' : 'Tente um número menor.')
    }
  }

  function reiniciar() {
    setSecreto(Math.floor(Math.random() * 10) + 1)
    setPalpite('')
    setMensagem('')
  }

  return (
    <form className="mini-adivinhar" onSubmit={verificar}>
      <p>Estou pensando em um número de 1 a 10.</p>
      <input
        type="number"
        min="1"
        max="10"
        value={palpite}
        onChange={(evento) => setPalpite(evento.target.value)}
        aria-label="Seu palpite"
      />
      <button type="submit" className="botao botao--primario">testar palpite</button>
      {mensagem && <p className="mini-feedback" role="status">{mensagem}</p>}
      <button type="button" className="botao botao--contorno" onClick={reiniciar}>
        novo número
      </button>
    </form>
  )
}

function MiniProjeto({ id, titulo, onClose }) {
  useEffect(() => {
    function fecharComEscape(evento) {
      if (evento.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', fecharComEscape)
    return () => document.removeEventListener('keydown', fecharComEscape)
  }, [onClose])

  const conteudos = {
    1: <MiniPortfolio />,
    2: <MiniFormulario />,
    3: <MiniDado />,
    4: <JogoMemoria />,
    5: <TesteReacao />,
    6: <AdivinheNumero />,
  }

  return (
    <div className="mini-projeto__sobreposicao" onMouseDown={onClose}>
      <section
        className="mini-projeto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mini-projeto-titulo"
        onMouseDown={(evento) => evento.stopPropagation()}
      >
        <div className="mini-projeto__cabecalho">
          <div>
            <span className="mini-projeto__etiqueta">mini projeto</span>
            <h2 id="mini-projeto-titulo">{titulo}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar mini projeto">
            ×
          </button>
        </div>
        <div className="mini-projeto__conteudo">{conteudos[id]}</div>
      </section>
    </div>
  )
}

export default MiniProjeto
