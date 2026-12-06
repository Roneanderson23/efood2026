import styled from 'styled-components'
import { Link } from 'react-router-dom'

import { cores } from '../../styles'

export const ButtonContainer = styled.button`
  font-family: Roboto;
  font-weight: 700;
  font-style: Bold;
  font-size: 14px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 1%;
  text-align: center;
  background-color: ${cores.rosaEscuro};
  width: 82px;
  height: 24px;
  opacity: 1;
  margin-bottom: 80px;
  margin-top: 16px;
`

export const ButtonLink = styled(Link)`
  font-family: Roboto;
  font-weight: 700;
  font-style: Bold;
  font-size: 14px;
  color: ${cores.rosaEscuro}
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
  text-align: center;
  
`
