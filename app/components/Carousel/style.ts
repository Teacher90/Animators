import styled from "styled-components";
import { coreCOlors } from '../colors/colors';

export const SectionTitle = styled.h1`
  font-size: 36px;
  text-align: center;
  margin-bottom: 20px;
  color: ${coreCOlors.white};
  position: relative;

  &:after {
    content: "";
    display: block;
    width: 80px;
    height: 4px;
    background: linear-gradient(90deg, #3498db, #2ecc71);
    margin: 15px auto;
    border-radius: 2px;
  }
`;

export const SectionSubtitle = styled.p`
  text-align: center;
  font-size: 1.2rem;
  color: ${coreCOlors.white};
  margin-bottom: 20px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
`;

export const TitleWrapper = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  text-align: center;
  transform: translateY(-50%);
  z-index: 2;
`;

export const Overlay = styled.div`
  position: absolute;
  width: 100%;
  top: 0;
  left: 0;
  height: 100%;
  opacity: 0.6;
  z-index: 1;
  background-color: ${coreCOlors.black}
`;
