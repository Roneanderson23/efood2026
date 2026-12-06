import styled from 'styled-components'

import { Props } from '.'
import { cores } from '../../styles'
import { Card } from '../Footer/styles'

export const Container = styled.section<Omit<Props, 'efoods'>>`
  padding-top: 32px 0;
  background-color: ${(props) =>
    props.background === 'branco' ? cores.Branco : cores.rosaClaro};

  ${Card} {
    background-color: ${(props) =>
      props.background === 'branco' ? cores.rosaClaro : cores.Branco};
  }
`
export const List = styled.ul`
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 80px;
  justify-content: center;
`
