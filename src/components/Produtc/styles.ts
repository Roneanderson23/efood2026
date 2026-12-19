import styled from 'styled-components'
import { cores } from '../../styles'

export const Card = styled.div`
  background-color: ${cores.rosaEscuro};
  padding: 8px;
  margin-bottom: 32px;
  width: 320px;
  height: 338px;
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
`
export const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  justify-content: center;
  display: none;
  align-items: center;

  &.visivel {
    display: flex;
  }

  .overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.6);
  }
`
export const ModalContent = styled.div`
  max-width: 1024px;
  position: relative;
  z-index: 1;

  header {
    // display: flex;
    justify-content: space between;
    margin-bottom: 24px;
  }

  img {
    display: block;
    max-widht: 100%;
    background-color: rgba(230, 103, 103, 1);
  }
`
