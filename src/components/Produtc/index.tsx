import {
  Button,
  Card,
  CardDescricao,
  Descricao,
  Img,
  Modal,
  Titulo,
  ModalContent
} from './styles'

import imgFundo from '../../assets/Imagem/fundoModal.png'
import fechar from '../../assets/Imagem/fechar.png'
import { useState } from 'react'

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
      <Modal>
        <ModalContent className="container">
          <header>
            <img src={fechar} alt="Icone de fechar" />
            <img src={imgFundo} />
          </header>
        </ModalContent>
        <div className="overlay"></div>
      </Modal>
    </>
  )
}

export default Product
