import styled from 'styled-components'
import { cores } from '../../styles'

export const Imagem = styled.div`
  width: 100%;
  height: 384px;
  display: block;
  background-repeat: no-repeat;
  background-size: cover;
`

export const Logo = styled.img`
  padding-top: 64px;
  display: flex;
  aling-itens: center;
  margin: auto;
`

export const Titulo = styled.h2`
  font-family: Roboto;
  font-weight: 900;
  font-style: Black;
  font-size: 36px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
  text-align: center;
  width: 539px;
  padding-top: 140px;
  margin: auto;
  margin-bottom: 40px;
  color: ${cores.rosaEscuro};
`
