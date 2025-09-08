"use client";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { PropsWithChildren } from "react";

// import theme from 'themes/default'
import { GlobalStyle } from "../../style";
import StyledComponentsRegistry from "../../lib/registry";

export const Providers = ({ children }: PropsWithChildren) => {
  return (
    <>
      <GlobalStyle />
      <StyledComponentsRegistry>
        <AntdRegistry>{children}</AntdRegistry>
      </StyledComponentsRegistry>
    </>
  );
};
