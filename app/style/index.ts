
import { createGlobalStyle } from 'styled-components'
import reset from 'styled-reset'
import globalStyles from './globalStyles'

export const GlobalStyle = createGlobalStyle`
  ${reset}
  ${globalStyles}
`