import styled from 'styled-components'
import { cores } from '../../styles'

export const Card = styled.div`
  padding-top: 40px;
  margin-right: 100px;
  margin: 0 auto;
`
export const Items = styled.nav`
  display: flex;
  justify-content: center;
  align-items: center;
`
export const Section = styled.section`
  width: 100%;
  height: 298px;
`
export const Item = styled.li`
  margin-right: 8px;

  img {
    width: 24px;
    height: 24px;
    margin: 0 auto;
  }
`

export const LogoImg = styled.img`
  margin: auto;
  height: 58px;
  width: 128px;
  display: flex;
  justify-content: center;
  aling-items: center;
  margin-bottom: 40px;
`
export const Descricao = styled.p`
  width: 480px;
  height: 24px;
  padding-top: 80px;
  margin: auto;
  font-family: Roboto;
  font-weight: 400px;
  font-size: 10px;
  line-height: 100%;
  letter-spacing: 1px;
  text-align: center;
  color: ${cores.rosaEscuro};
`
