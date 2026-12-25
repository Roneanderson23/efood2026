import { useState } from 'react'
import { Efood2 } from '../../pages/Products'
import Gallery from '../Gallery'

import Product from '../Produtc'
import { Container, List, Modal, ModalContent } from './styles'

export type Props = {
  background: 'rosaClaro'
  efood2: Efood2[]
}

const ProductsList = ({ efood2 }: Props) => {
  const [modalEstaAberto, setmodalEstaAberto] = useState(false)
  return (
    <>
      <Container>
        <div className="container">
          <List onClick={() => setmodalEstaAberto(true)}>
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
      <Modal className={modalEstaAberto ? 'visivel' : ''}>
        <ModalContent
          onClick={() => setmodalEstaAberto(false)}
          className="container"
        >
          <Gallery />
        </ModalContent>
        <div className="overlay"></div>
      </Modal>
    </>
  )
}
export default ProductsList

//  <Section className="container">
//       <>
//         <Img src={''} alt="icone de fechar" />
//         <Container>
//           <img src={''} />
//           <div>
//             <Titulo>Pizza Marguerita</Titulo>
//             <Descricao>
//               A pizza Margherita é uma pizza clássica da culinária italiana,
//               reconhecida por sua simplicidade e sabor inigualável. Ela é feita
//               com uma base de massa fina e crocante, coberta com molho de tomate
//               fresco, queijo mussarela de alta qualidade, manjericão fresco e
//               azeite de oliva extra-virgem. A combinação de sabores é perfeita,
//               com o molho de tomate suculento e ligeiramente ácido, o queijo
//               derretido e cremoso e as folhas de manjericão frescas, que
//               adicionam um toque de sabor herbáceo. É uma pizza simples, mas
//               deliciosa, que agrada a todos os paladares e é uma ótima opção
//               para qualquer ocasião. <br />
//               <br /> Serve: de 2 a 3 pessoas
//             </Descricao>
//             <button>Adicionar ao carrinho - R$ 60,90</button>
//           </div>
//         </Container>
//       </>
//     </Section>
