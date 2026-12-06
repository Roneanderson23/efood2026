import logo from '../../assets/Imagem/logo.png'
import fundo from '../../assets/Imagem/fundo.png'
import rede from '../../assets/Imagem/rede.png'
import instagram from '../../assets/Imagem/instagram.png'
import twitter from '../../assets/Imagem/twitter.png'

import { Item, Items, LogoImg, Descricao, Card, Section } from './styles'

const Footer = () => (
  <Card style={{ backgroundImage: `url(${fundo})` }}>
    <Section className="container">
      <LogoImg src={logo} />
      <Items>
        <Item>
          <img src={rede} alt="rede social" />
        </Item>
        <Item>
          <img src={instagram} alt="instagram" />
        </Item>
        <Item>
          <img src={twitter} alt="twitter" />
        </Item>
      </Items>
      <Descricao>
        A efood é uma plataforma para divulgação de estabelecimentos, a
        responsabilidade pela entrega, qualidade dos produtos é toda do
        estabelecimento contratado.{' '}
      </Descricao>
    </Section>
  </Card>
)

export default Footer
