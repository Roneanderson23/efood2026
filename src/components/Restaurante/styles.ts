import styled from 'styled-components'
import { cores } from '../../styles'
import { TagContainer } from '../Tag/styles'
import { Link } from 'react-router-dom'

export const Card = styled(Link)`
  margin: 48px;
  color: ${cores.rosaEscuro};
  position: relative;

  img {
    width: 472px;
    height: 217px;
  }

  ${TagContainer} {
    margin-right: 16px;
  }
`
export const Titulo = styled.h2`
  font-weight: bold;
  font-size: 18px;
  display: block;
  // margin-top: 8px;
`
export const Descricao = styled.p`
  width: 456px;
  height: 88px;
  font-family: Roboto;
  font-weight: 400;
  font-style: Regular;
  font-size: 14px;
  leading-trim: NONE;
  line-height: 22px;
  letter-spacing: 0%;
  display: block;
  // margin-top: 16px;
  // margin-bottom: 16px;
`
export const Article = styled.article`
  width: 472px;
  height: 181px;
  padding: 8px;
  border-width: 0px 1px 1px 1px;
  border-style: solid;
  border-color: #e66767;
`

export const Button = styled.button`
  width: 82px;
  height: 24px;
  background-color: ${cores.rosaEscuro};
  color: ${cores.Branco};
  border: none;
  font-family: Roboto;
  font-weight: 700;
  font-style: Bold;
  font-size: 14px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
  text-align: center;
  margin-top: 26px;
`

export const Infos = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
`
