import { Imagem, Titulo } from './styles'

import apreImage from '../../assets/Imagem/imgFundo.png'
import Tag from '../Tag'

const Apresentacao = () => (
  <Imagem style={{ backgroundImage: `url(${apreImage})` }}>
    <div className="container">
      <Tag>Italiana</Tag>
      <Titulo>La Dolce Vita Trattoria</Titulo>
    </div>
  </Imagem>
)

export default Apresentacao
