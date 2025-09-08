import styled from "styled-components";

type IOpenMenu = {
  $isOpenMenu: boolean;
};

export const BurgerButton = styled.div<IOpenMenu>`
  position: relative;
  display: block;
  width: 18px;
  height: ${({ $isOpenMenu }) => ($isOpenMenu ? "0" : "2px")};
  background-color: ${({ theme }) => theme.coreColors.neutral[9]};
  border-radius: 8px;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: ${({ $isOpenMenu }) => ($isOpenMenu ? "0" : "6px")};
    transform: ${({ $isOpenMenu }) =>
      $isOpenMenu ? "rotate(45deg)" : "rotate(0deg)"};
    width: 100%;
    height: 2px;
    background-color: ${({ theme }) => theme.coreColors.neutral[9]};
    border-radius: 8px;
    transition: all 0.2s ease-in-out;
  }

  &::after {
    content: "";
    position: absolute;
    left: 0;
    top: ${({ $isOpenMenu }) => ($isOpenMenu ? "0" : "-6px")};
    transform: ${({ $isOpenMenu }) =>
      $isOpenMenu ? "rotate(-45deg)" : "rotate(0deg)"};
    width: 100%;
    height: 2px;
    background-color: ${({ theme }) => theme.coreColors.neutral[9]};
    border-radius: 8px;
    transition: all 0.2s;
  }
`;
