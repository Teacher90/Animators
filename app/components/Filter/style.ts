import styled from "styled-components";
import { coreCOlors } from "../colors/colors";
import { media } from "../../utils/media";

export const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  border: 2px solid #bbdefb;
  border-radius: 10px;
  padding: 10px;
  margin: 10px;
  min-width: 200px;
  gap: 8px;
  text-align: center;
  cursor: pointer;
  transition: transform 0.2s;
  background: linear-gradient(135deg, #e3f2fd, #ffffff);
  /* background: ${coreCOlors.blue};
   */
  /* background: linear-gradient(
    135deg,
    #e0f7fa 0%,
    #b2ebf2 25%,
    #80deea 50%,
    #4dd0e1 75%,
    #26c6da 100%
  ); */
  /* background: linear-gradient(
    45deg,
    #f0f8ff 0%,
    #e6f7ff 25%,
    #d1f2ff 50%,
    #b3e5fc 75%,
    #81d4fa 100%
  ); */
  /* background: linear-gradient(
    120deg,
    #e3f2fd 0%,
    #bbdefb 25%,
    #90caf9 50%,
    #64b5f6 75%,
    #42a5f5 100%
  ); */
  /* background: linear-gradient(
    90deg,
    #e0f2f1 0%,
    #b2dfdb 25%,
    #80cbc4 50%,
    #4db6ac 75%,
    #26a69a 100%
  ); */
  /* background: linear-gradient(180deg, #ffffff 0%, #f5fcff 15%, #e1f5fe 30%, #b3e5fc 60%, #81d4fa 85%, #29b6f6 100%); */

  color: ${coreCOlors.black};
  flex: 1;

  @media ${media["pad-"]} {
    width: 80%;
    height: max-content;
  }

  @media ${media["phone"]} {
    width: 100%;
    height: max-content;
  }

  &:hover {
    transform: scale(1.05);
  }
`;

export const FilterButton = styled.button<{ $isActive: boolean }>`
  background-color: ${({ $isActive }) =>
    $isActive ? "#bbdefb" : "transparent"};
  color: ${coreCOlors.black};
  margin: 5px;
  padding: 10px;
  min-width: 100px;
  border-radius: 10px;
  cursor: pointer;
  border: 1px solid #29b6f6;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ $isActive }) => ($isActive ? "#29b6f6" : "#b3e5fc")};
  }
`;
