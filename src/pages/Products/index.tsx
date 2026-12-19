import { useParams } from 'react-router-dom'

import Apresentacao from '../../components/Apresentacao'
import ProductsList from '../../components/ProductsList/inde'

import { useEffect, useState } from 'react'
import Gallery from '../../components/Gallery'
import Vector from '../../components/Vector'

export type Efood2 = {
  id: number
  titulo: string
  destacado: true
  tipo: 'italiana'
  avaliacao: number
  capa: string
  descricao: string
}

const Products = () => {
  const { id } = useParams()
  const [action2, setAction2] = useState<Efood2[]>([])

  useEffect(() => {
    fetch('https://api-ebac.vercel.app/api/efood/restaurantes')
      .then((res) => res.json())
      .then((res) => setAction2(res))
  }, [id])

  return (
    <>
      {
        <>
          <Vector />
          <Apresentacao />
          <ProductsList background={'rosaClaro'} efood2={action2} />
        </>
      }
    </>
  )
}

export default Products
