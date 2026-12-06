import styled from 'styled-components'
import { cores } from '../../styles'

export const Imagem = styled.div`
  margin: auto;
  width: 100%;
  height: 186px;
  display: flex;
  align-items: center;
`
export const Links = styled.ul`
  display: flex;
  justify-content: space-between;
`

export const LinkItens = styled.li`
  margin-right: 16px;

  a {
    color: ${cores.rosaEscuro};
    text-decoration: nome;
    font-weight: bold;
    align-items: center;
    padding-top: 16px;
    display: flex;
    padding-bottom: 65px;
  }

  img {
    margin-left: 96px; //para centralizar img do logo vector
  }
`
