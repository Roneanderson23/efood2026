import styled from 'styled-components'
import { cores } from '../../styles'

export const Section = styled.section`
  width: 1024px;
  height: 344px;
  angle: 0 deg;
  opacity: 1;
  position: relative;
  z-index: 1;
  color: ${cores.corButton};
  background-color: ${cores.rosaEscuro};
`
export const Img = styled.img`
  width: 16px;
  height: 16px;
  angle: 0 deg;
  opacity: 1;
  angle: 0 deg;
  opacity: 1;
  margin-top: 8px;
  margin-left: 1000px;
`

export const Container = styled.div`
  display: flex;

  > img {
    margin: 0 auto 24px 24px;
    width: 280px;
    height: 280px;
    object-fit: cover;
  }
`

export const Titulo = styled.h2`
  width: 140px;
  height: 21px;
  margin-left: 24px;
  opacity: 1;
  font-family: Roboto;
  font-weight: 900;
  font-style: Black;
  font-size: 18px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
  text-align: center;
`
export const Descricao = styled.p`
  margin: 24px;
  font-family: Roboto;
  font-weight: 400;
  font-style: Regular;
  font-size: 14px;
  leading-trim: NONE;
  line-height: 22px;
  letter-spacing: 0%;
`

export const Button = styled.button`
  margin: 0 auto 0 24px;
  width: 218px;
  height: 24px;
  font-family: Roboto;
  font-weight: 700;
  font-style: Bold;
  font-size: 14px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
  text-align: center;
  border: none;
  background-color: ${cores.rosaClaro};
  color: ${cores.rosaEscuro};
`
// export const Modal = styled.div`
//   position: fixed;
//   top: 0;
//   left: 0px;
//   width: 100%;
//   height: 100%;
//   display: none;
//   align-items: center;
//   justify-content: center;

//   &.visivel {
//     display: flex;
//   }

//   .overlay {
//     position: absolute;
//     top: 0;
//     left: 0;
//     width: 100%;
//     height: 100%;
//     background-color: rgba(0, 0, 0, 0.8);
//   }
// `
