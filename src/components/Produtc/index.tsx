import { useState } from 'react'
import {
  Button,
  Card,
  CardDescricao,
  Descricao,
  Img,
  // Modal,
  Titulo
  // ModalContent
} from './styles'

// import imgFundo from '../../assets/Imagem/fundoModal.png'
// import fechar from '../../assets/Imagem/fechar.png'
// import { useState } from 'react'
// import { Container } from '../Gallery/style'

type Props = {
  title: string
  description: string
  image: string
}

const Product = ({ description, image, title }: Props) => {
  return (
    <>
      <Card>
        <Img src={image} alt="pizza marguerita" />
        <CardDescricao>
          <Titulo>{title}</Titulo>
          <Descricao>{description}</Descricao>
        </CardDescricao>
        <Button>Adicionar ao carrinho</Button>
      </Card>
    </>
  )
}

export default Product

//criar o modelo do modal aqui
/* <Modal className={modalEstaAberto ? 'visivel' : ''}>
        <ModalContent className="container">
          <Container>
            <Titulo>Pizza Marguerita</Titulo>
            <ImgFechar src={fechar} alt="Icone de fechar" />
            <div>
              <img src={pizza} alt="pizza" />
              <article>
                A pizza Margherita é uma pizza clássica da culinária italiana,
                reconhecida por sua simplicidade e sabor inigualável. Ela é
                feita com uma base de massa fina e crocante, coberta com molho
                de tomate fresco, queijo mussarela de alta qualidade, manjericão
                fresco e azeite de oliva extra-virgem. A combinação de sabores é
                perfeita, com o molho de tomate suculento e ligeiramente ácido,
                o queijo derretido e cremoso e as folhas de manjericão frescas,
                que adicionam um toque de sabor herbáceo. É uma pizza simples,
                mas deliciosa, que agrada a todos os paladares e é uma ótima
                opção para qualquer ocasião. <br /> Serve: de 2 a 3 pessoas
              </article>
              <Button>Adicionar ao carinho</Button>
            </div>
          </Container>
        </ModalContent>
        <div className="overlay"></div>
        <Container />
      </Modal> */
// }

/*<Modal className={modalEstaAberto ? 'visivel' : ''}>
        <ModalContent className="container">
          <header>
            <img
              src={fechar}
              onClick={() => setModalEstaAberto(false)}
              alt="Icone de fechar"
            />
            <img src={imgFundo} />
          </header>
        </ModalContent>
        <div className="overlay"></div>
        <Container />
      </Modal>*/
