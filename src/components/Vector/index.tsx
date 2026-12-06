import { Imagem, LinkItens, Links } from './styles'
import imagApre from '..//..//assets/Imagem/imgAprFundo.png'
import logo from '../../assets/Imagem/logo.png'

const Vector = () => (
  <Imagem style={{ backgroundImage: `url(${imagApre})` }}>
    <div className="container">
      <nav>
        <Links>
          <LinkItens>
            <a href="#">Restaurantes</a>
          </LinkItens>
          <LinkItens>
            <img src={logo} alt="efood" />
          </LinkItens>
          <LinkItens>
            <a href="#">0 produto(s) no carrinho</a>
          </LinkItens>
        </Links>
      </nav>
    </div>
  </Imagem>
)

export default Vector
