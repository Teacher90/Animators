import { FC, ReactNode } from 'react'
import { StyledButtonRainbow } from './style'
import Link from 'next/link'
interface ICommonButton {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  children?: ReactNode
  isUserInfo?: boolean
  text: string
  link: string
}

export const Button: FC<ICommonButton> = (props) => {
  const { isUserInfo, text, link } = props
  const { onClick } = props
  return (
    <>
      {!link ? (
        <StyledButtonRainbow onClick={onClick} $isUserInfo={isUserInfo}>
          {text}
        </StyledButtonRainbow>
      ) : (
        <Link href={link}>
          <StyledButtonRainbow onClick={onClick} $isUserInfo={isUserInfo}>
            {text}
          </StyledButtonRainbow>
        </Link>
      )}
    </>
  )
}
