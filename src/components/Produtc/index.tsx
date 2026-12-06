import { Button, Card, CardDescricao, Descricao, Img, Titulo } from './styles'

type Props = {
  title: string
  description: string
  image: string
}

const Product = ({ description, image, title }: Props) => (
  <div>
    <Card>
      <Img src={image} alt="pizza marguerita" />
      <CardDescricao>
        <Titulo>{title}</Titulo>
        <Descricao>{description}</Descricao>
      </CardDescricao>
      <Button>Adicionar ao carrinho</Button>
    </Card>
  </div>
)

export default Product
