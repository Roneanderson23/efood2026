import { Efood2 } from '../../pages/Products'
import Gallery from '../Gallery'
import Product from '../Produtc'
import { Container, List, Modal } from './styles'

export type Props = {
  background: 'rosaClaro'
  efood2: Efood2[]
}

const ProductsList = ({ background, efood2 }: Props) => (
  <>
    <Container>
      <div className="container">
        <List>
          {efood2.map((efood) => (
            <Product
              key={efood.id}
              title={efood.titulo}
              description={efood.descricao}
              image={efood.capa}
            />
          ))}
        </List>
      </div>
    </Container>
    <Modal>
      <Gallery />
      <div className="overlay"></div>
    </Modal>
  </>
)

export default ProductsList
