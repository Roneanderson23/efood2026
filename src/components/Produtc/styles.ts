import styled from 'styled-components'
import { cores } from '../../styles'

export const Card = styled.div`
  background-color: ${cores.rosaEscuro};
  padding: 8px;
  margin-bottom: 32px;
  width: 320px;
  height: 338px;

  //codigo para usar no proximo styles
  // position: relative;
  // &::after {
  //   position: absolute;
  //   top: 0;
  //   left: 0;
  //   width: 100%;
  //   height: 100%;
  //   background-color: rgba(200, 200, 200, 0.4);
  //   content: '';
  // }
`
export const CardDescricao = styled.p`
  width: 304px;
  height: 88px;
  margin-bottom: 40px;
`
export const Img = styled.img`
  width: 100%;
  height: 167px;
  background-size: cover;
`

export const Titulo = styled.h3`
  font-weight: 700;
  font-style: Bold;
  font-size: 18px;
  margin-bottom: 8px;
  color: ${cores.Branco};
`

export const Descricao = styled.p`
  font-family: Roboto;
  font-weight: 400;
  font-style: Regular;
  font-size: 14px;
  color: ${cores.Branco};
  font-style: Regular;
`
export const Button = styled.button`
  width: 304px;
  height: 24px;
  font-family: Roboto;
  font-weight: 700;
  font-style: Bold;
  font-size: 14px;

  color: ${cores.rosaEscuro};
  background-color: ${cores.Branco};
  border: none;

  // .Button:hover {
  //   background-color:${cores.rosaClaro}
  //   transform: translateY(-2px);
  // }
`
