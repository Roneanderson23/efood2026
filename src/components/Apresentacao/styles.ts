import styled from 'styled-components'
import { TagContainer } from '../Tag/styles'
import { cores } from '../../styles'

export const Imagem = styled.div`
  width: 100%;
  height: 280px;
  display: block;
  background-repeat: no-repeat;
  background-size: cover;

  .container {
    position: relative;
    padding-top: 215px;
  }

  ${TagContainer} {
    position: absolute;
    top: 32px;
    font-family: Roboto;
    font-weight: 100px;
    font-style: Thin;
    font-size: 32px;
    leading-trim: NONE;
    line-height: 100%;
    letter-spacing: 1%;
    background-color: transparent;
    color: ${cores.corButton};
  }
`

export const Titulo = styled.h2`
  font-family: Roboto;
  font-weight: 900;
  font-style: Black;
  font-size: 32px;
  max-width: 676px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
  color: ${cores.corButton};
`
