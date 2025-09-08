"use client";

import { Menu, MenuProps } from "antd";
import {
  AppstoreOutlined,
  MailOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import React from "react";
import Carousel from "./components/Carousel";
import Test from "./components/Filter";
import { SectionWrapper } from "./components/commonComponents/Section/style";
import AboutTeam from "./components/AboutTeam";
import { Title } from "./components/commonComponents/BlockTitle/style";
import ProgramTimeline from "./components/ProgramTimeline";
import { coreCOlors } from "./components/colors/colors";
// import { HeaderBurgerButton } from "./components/Header/BurgerMenu";
//             <HeaderBurgerButton></HeaderBurgerButton>

type MenuItem = Required<MenuProps>["items"][number];

export default function Home() {
  const handleMenuClick = (id: string) => {
    const element = document.getElementById(id);

    if (element) {
      const menuHeight = 46; // Высота вашего меню
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - menuHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const menuItems: MenuItem[] = [
    {
      key: "about",
      icon: <MailOutlined />,
      label: "О нас",
      onClick: () => handleMenuClick("1"),
    },
    {
      key: "gallery",
      icon: <SettingOutlined />,
      label: "Галерея",
      onClick: () => handleMenuClick("2"),
    },
    {
      key: "services",
      icon: <AppstoreOutlined />,
      label: "Услуги",
      onClick: () => handleMenuClick("3"),
    },
    {
      key: "reviews",
      icon: <AppstoreOutlined />,
      label: "Отзывы",
      onClick: () => handleMenuClick("4"),
    },
  ];

  return (
    <div>
      <main>
        <div style={{ paddingTop: "46px" }}>
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              zIndex: 1000,
              backgroundColor: `${coreCOlors.blue}`,
            }}
          >
            <Menu
              color={`${coreCOlors.blue}`}
              mode="horizontal"
              items={menuItems}
            ></Menu>
          </div>

          {/* Контент */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "32px",
              justifyContent: "center",
              alignItems: "center",
              // padding: "0 32px 0 32px",
            }}
          >
            <SectionWrapper id="2" style={{margin: '0 -32px'}}>
              <Carousel></Carousel>
            </SectionWrapper>

            <SectionWrapper id="1">
              <Title title="О НАШЕЙ КОМАНДЕ"></Title>
              <AboutTeam></AboutTeam>
            </SectionWrapper>

            <SectionWrapper id="3">
              <ProgramTimeline></ProgramTimeline>
            </SectionWrapper>
            <SectionWrapper id="4">
              <Test></Test>
              {/* Отзывы */}
            </SectionWrapper>
          </div>
        </div>
      </main>
      <footer
        style={{
          backgroundColor: "black",
          color: "white",
          padding: "16px",
          marginTop: "32px",
          height: "200px",
          display: "flex",
          gap: "10px",
        }}
      >
        <ul style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          КОНТАКТЫ
          <li>
            {" "}
            Ксения:<br></br> 8888888888
          </li>
          <li>
            {" "}
            Кирилл: <br></br>9999999999
          </li>
        </ul>
        <ul>
          Соц Сети:
          <li>telegram</li>
          <li>vk</li>
        </ul>
      </footer>
    </div>
  );
}
