import { useEffect, useState } from 'react'
import Banner from '../../components/Banner'
import RestauranteList from '../../components/RestauranteList'

export type Efood = {
  id: number
  titulo: string
  destacado: boolean
  tipo: string
  avaliacao: number
  descricao: string
  capa: string
  menu: []
}

const Home = () => {
  const [action, setAction] = useState<Efood[]>([])

  useEffect(() => {
    fetch('https://api-ebac.vercel.app/api/efood/restaurantes')
      .then((res) => res.json())
      .then((res) => setAction(res))
  }, [])
  return (
    <>
      <Banner />
      <RestauranteList background={'rosaClaro'} efoods={action} />
    </>
  )
}
export default Home
