import { Efood } from '../../pages/Home'
import Restaurante from '../Restaurante'

import { Container, List } from './styles'

export type Props = {
  background: 'rosaClaro' | 'branco'
  efoods: Efood[]
}

const RestauranteList = ({ background, efoods }: Props) => {
  const getEfoodTags = (efood: Efood) => {
    const tags = []

    if (efood.tipo) {
      tags.push('Destaque da semana')
    }

    // if (efood) {
    //   tags.push(efood.tipo)
    // }

    return tags
  }

  return (
    <Container background={background}>
      <div className="container">
        <List>
          {efoods.map((efood) => (
            <Restaurante
              key={efood.id}
              title={efood.titulo}
              description={efood.descricao}
              infos={getEfoodTags(efood)}
              image={efood.capa}
              id={efood.id}
            />
          ))}
        </List>
      </div>
    </Container>
  )
}

export default RestauranteList
// id={Restaurante.id}
