"use client";

import React from "react";
import { Carousel as CarouselAntd } from "antd";
import Image from "next/image";
import * as S from "./style";
const Carousel: React.FC = () => {
  // Стили для слайдов
  const slideStyle: React.CSSProperties = {
    height: "600px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "48px",
    fontWeight: "bold",
    color: "white",
  };

  return (
    <div style={{ width: "100%", maxWidth: "100vw", position: "relative" }}>
      <CarouselAntd
        autoplay
        dots={true}
        dotPosition="bottom"
        effect="fade"
        className="custom-carousel"
        // arrows
      >
        <>
          <div
            style={{
              ...slideStyle,
              background: "#ff6b6b",
              position: "relative",
            }}
          >
            <Image
              style={{ objectFit: "cover" }}
              src={"/imgs/2.jpg"}
              alt="1"
              fill
              sizes="100vw"
            ></Image>
          </div>
        </>
        <div>
          <div
            style={{
              ...slideStyle,
              background: "#4ecdc4",
              position: "relative",
            }}
          >
            <Image
              style={{ objectFit: "cover" }}
              src={"/imgs/1.jpg"}
              alt="2"
              fill
            ></Image>
          </div>
        </div>
        <div>
          <div
            style={{
              ...slideStyle,
              background: "#45b7d1",
              position: "relative",
            }}
          >
            <Image
              style={{ objectFit: "cover" }}
              src={"/imgs/3.jpg"}
              alt="3"
              fill
            ></Image>
          </div>
        </div>
        <div>
          <div
            style={{
              ...slideStyle,
              background: "#f9ca24",
              position: "relative",
            }}
          >
            <Image
              style={{ objectFit: "cover" }}
              src={"/imgs/4.jpg"}
              alt="4"
              fill
            ></Image>
          </div>
        </div>
      </CarouselAntd>
      <S.TitleWrapper>
        <S.SectionTitle>Мы создаём праздники</S.SectionTitle>
        <S.SectionSubtitle>
          Профессиональные организаторы мероприятий, которые дарят незабываемые
          эмоции
        </S.SectionSubtitle>
      </S.TitleWrapper>
      <S.Overlay></S.Overlay>
    </div>
  );
};
export default Carousel;
