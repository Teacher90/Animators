export const breakpoints = {
  ['ultraHD-']: '3839px',
  ['fullHD-']: '1919px',
  ['macbook15-']: '1439px',
  ['content-']: '1319px',
  ['laptop-']: '1279px',
  ['tablet-']: '1023px',
  ['pad-']: '767px',
  phone: '599px',
  phone475: '475px',
  iphone8: '413px',
  iphone6: '379px',
  iphone5: '349px'
} as const

export type TBreakpoints = typeof breakpoints
