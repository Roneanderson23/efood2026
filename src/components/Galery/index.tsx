import {} from './styles'

import pizza from '../../assets/Imagem/pizzaModal.png'
import { Items, Item } from '../Footer/styles'

// import fechar from '../../assets/Imagem/fechar.png'
const Galery = () => (
  <section className="container">
    <Items>
      <Item>
        <img src={pizza} alt="imagem da pizza" />
        <p>
          <h2>titulo</h2>
          <a>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Est alias
            enim illum. Dolorum molestias provident itaque corrupti illo aut sed
            commodi, similique veniam fugit, quis ipsa possimus aliquam. Vero,
            excepturi.
          </a>
        </p>
        <button>Adicionar ao carrinho</button>
      </Item>
    </Items>
  </section>
)

export default Galery

//cria o modal a partir daqui

//  <p>
//         <h2>titulo</h2>
//         <a>
//           Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe,
//           facilis neque. Praesentium velit voluptates maxime eaque optio
//           expedita suscipit ex dolorem ut tenetur numquam unde itaque, quis sit
//           esse soluta.
//         </a>
//       </p>
//       <button>Adicionar ao carrinho</button>
