import pizza from '../../assets/Imagem/pizzaModal.png'
import fechar from '../../assets/Imagem/fechar.png'
import { Button, Container, Descricao, Img, Section, Titulo } from './style'

type ModalItem = {
  type: 'image'
  url: string
}

const mock: ModalItem[] = [
  {
    type: 'image',
    url: pizza
  }
]

const Gallery = () => (
  <Section className="container">
    {mock.map((media, index) => (
      <>
        <Img src={fechar} alt="icone de fechar" />
        <Container>
          <img src={media.url} alt={`midia ${index + 1} de nome da pizza`} />
          <div>
            <Titulo>Pizza Marguerita</Titulo>
            <Descricao>
              A pizza Margherita é uma pizza clássica da culinária italiana,
              reconhecida por sua simplicidade e sabor inigualável. Ela é feita
              com uma base de massa fina e crocante, coberta com molho de tomate
              fresco, queijo mussarela de alta qualidade, manjericão fresco e
              azeite de oliva extra-virgem. A combinação de sabores é perfeita,
              com o molho de tomate suculento e ligeiramente ácido, o queijo
              derretido e cremoso e as folhas de manjericão frescas, que
              adicionam um toque de sabor herbáceo. É uma pizza simples, mas
              deliciosa, que agrada a todos os paladares e é uma ótima opção
              para qualquer ocasião. <br />
              <br /> Serve: de 2 a 3 pessoas
            </Descricao>
            <Button>Adicionar ao carrinho - R$ 60,90</Button>
          </div>
        </Container>
      </>
    ))}
  </Section>
)

export default Gallery

//  <Section>
//       <img src={pizza} alt="pizza" />
//       <Titulo>titulo</h2>
//       <img src={fechar} />
//       <article>
//         A pizza Margherita é uma pizza clássica da culinária italiana,
//         reconhecida por sua simplicidade e sabor inigualável. Ela é feita com
//         uma base de massa fina e crocante, coberta com molho de tomate fresco,
//         queijo mussarela de alta qualidade, manjericão fresco e azeite de oliva
//         extra-virgem. A combinação de sabores é perfeita, com o molho de tomate
//         suculento e ligeiramente ácido, o queijo derretido e cremoso e as folhas
//         de manjericão frescas, que adicionam um toque de sabor herbáceo. É uma
//         pizza simples, mas deliciosa, que agrada a todos os paladares e é uma
//         ótima opção para qualquer ocasião. <br /> Serve: de 2 a 3 pessoas
//       </article>
//       <Button>Adicionar ao carinho</Button>
//     </section>
