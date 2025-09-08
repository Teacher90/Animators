import styled, { keyframes } from 'styled-components';
import { style } from './constants';


const animate = keyframes`
  0% {
    background-position: 0;
  }
  100% {
    background-position: 200%;
  }
`;

export const StyledButtonRainbow = styled.button<{ $isUserInfo?: boolean }>`
  border: calc(0.08 * ${style.m}) solid transparent;
  position: relative;
  font-family: 'Space Grotesk';
  font-size: ${style.m};
  color: ${style.orange};
  border-radius: calc(0.7 * ${style.m});
  padding: calc(0.5 * ${style.m}) calc(1 * ${style.m});
  display: flex;
  justify-content: center;
  cursor: pointer;
  background: 
    linear-gradient(#121213, #121213), 
    linear-gradient(#121213 50%, rgba(18, 18, 19, 0.6) 80%, rgba(18, 18, 19, 0)), 
    linear-gradient(90deg, ${style.orange}, ${style.yellow}, ${style.green}, ${style.blue}, ${style.purple}, ${style.pink},${style.red});
  background-origin: border-box;
  background-clip: padding-box, border-box, border-box;
  background-size: 200%;
  animation: ${animate} 2s infinite linear;


  &::before {
    content: '';
    background: linear-gradient(90deg, ${style.orange}, ${style.yellow}, ${style.green}, ${style.blue}, ${style.purple}, ${style.pink},${style.red});
    height: 30%;
    width: 60%;
    position: absolute;
    bottom: -20%;
    /* z-index: -5; */
    background-size: 200%;
    animation: ${animate} 2s infinite linear;
    filter: blur(calc(1 * ${style.m}));
  }

  &:hover,
  &:hover::before {
    animation: ${animate} 0.5s infinite linear;
  }
`;
