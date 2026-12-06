import { Imagem, Logo, Titulo } from './styles'

import topoImg from '..//..//assets/Imagem/fundo.png'
import logoImg from '..//..//assets/Imagem/logo.png'

const Cabecalho = () => (
  <Imagem style={{ backgroundImage: `url(${topoImg})` }}>
    <div className="container">
      <Logo src={logoImg} alt="logo efood" />
      <Titulo>Viva experiências gastronômicas no conforto da sua casa</Titulo>
    </div>
  </Imagem>
)

export default Cabecalho
