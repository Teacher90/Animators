"use client";

import React, { FC } from "react";
import * as S from "./style";
import { TBlockTitle } from "./types";

const BlockTitle: FC<TBlockTitle> = ({ title }) => {
  return <S.Title>{title}</S.Title>;
};
export default BlockTitle;
