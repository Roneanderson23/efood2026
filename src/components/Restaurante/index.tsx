import Tag from '../Tag'

import { Card, Descricao, Titulo, Article, Button, Infos } from './styles'

type Props = {
  title: string
  description: string
  infos: string[]
  image: string
  id: number
}

const Restaurante = ({ id, title, description, image, infos }: Props) => (
  <Card to={`/product/${id}`}>
    <div className="container">
      <img src={image} alt="pizza fundo" />
      <Infos>
        {infos.map((info) => (
          <Tag key={info}>{info}</Tag>
        ))}
      </Infos>
      <Article>
        <Titulo>{title}</Titulo>
        <Descricao>{description}</Descricao>
        <Button>saiba mais</Button>
      </Article>
    </div>
  </Card>
)

export default Restaurante
{
  /* <Tag>Destaque da semana</Tag> */
}
// <Tag>Japonesa</Tag>
