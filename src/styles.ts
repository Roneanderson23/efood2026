import { createGlobalStyle } from 'styled-components'

export const cores = {
  rosaClaro: '#FFF8F2',
  rosaEscuro: '#E66767',
  rosaFundo: '#FFF8F2',
  Branco: '#FFEBD9',
  corButton: '#FFFFFF'
}

export const GlobalCss = createGlobalStyle`
    *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Roboto, san-serif;
    list-style: none;
    text-decoration: none;
    list-style: none;
}

body {
background-color: ${cores.rosaFundo}
}

.container {
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;
}
`
